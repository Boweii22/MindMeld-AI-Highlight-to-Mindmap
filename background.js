// Default settings
const DEFAULT_SETTINGS = {
  geminiApiKey: 'AIzaSyBg7ABDEc1moFA1wpWnHbIb2couW_CV4BQ',
  model: 'gemini-2.5-flash',
  temperature: 0.7,
  maxOutputTokens: 1000
};

// Initialize settings
chrome.runtime.onInstalled.addListener(() => {
  // Set default settings if not already set
  chrome.storage.sync.get(DEFAULT_SETTINGS, (items) => {
    chrome.storage.sync.set(items);
  });
  
  // Create context menu
  chrome.contextMenus.create({
    id: 'mindmeld-context-menu',
    title: 'Convert to AI Mindmap',
    contexts: ['selection']
  });
  
  // Create options page
  chrome.runtime.onInstalled.addListener(() => {
    chrome.runtime.openOptionsPage();
  });
});

// Handle context menu click
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'mindmeld-context-menu' && info.selectionText) {
    // Store the selected text and open the popup
    chrome.storage.local.set({ 
      selectedText: info.selectionText,
      isLoading: true,
      error: null
    }, () => {
      chrome.action.openPopup();
    });
  }
});

// Handle messages from popup and options page
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeText') {
    analyzeTextWithAI(request.text).then(result => {
      sendResponse(result);
    }).catch(error => {
      console.error('Error analyzing text:', error);
      sendResponse({
        success: false,
        error: error.message || 'Failed to analyze text'
      });
    });
    
    return true; // Required for async sendResponse
  }
  
  if (request.action === 'getSettings') {
    chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
      sendResponse({ success: true, settings });
    });
    return true;
  }
  
  if (request.action === 'saveSettings') {
    chrome.storage.sync.set(request.settings, () => {
      sendResponse({ success: true });
    });
    return true;
  }
});

// Helper function to check if a string is valid JSON
function isValidJson(str) {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
}

// Cache for API responses to avoid duplicate calls
const responseCache = new Map();

// Function to call Gemini API
async function analyzeTextWithAI(text) {
  // Check cache first
  const cacheKey = text.trim().toLowerCase();
  if (responseCache.has(cacheKey)) {
    console.log('Returning cached response for text');
    return responseCache.get(cacheKey);
  }
  // Get settings
  const { geminiApiKey, model, temperature, maxOutputTokens } = await new Promise(resolve => {
    chrome.storage.sync.get(DEFAULT_SETTINGS, resolve);
  });
  
  if (!geminiApiKey) {
    throw new Error('Gemini API key not configured. Please set it in the extension options.');
  }
  
  // Prepare the prompt
  const prompt = `Analyze the following text and extract 3-5 main concepts as nodes, 
  and identify relationships between them as links. 
  
  Required JSON format (only respond with this exact structure):
  {
    "nodes": [
      {"id": "concept1", "group": "category1"},
      {"id": "concept2", "group": "category2"}
    ],
    "links": [
      {"source": "concept1", "target": "concept2"}
    ]
  }
  
  Text to analyze: "${text}"
  
  Important:
  - Only return the JSON object, no markdown formatting or additional text
  - Ensure all nodes have unique 'id' values
  - Use simple, clear group names (1-2 words)
  - Keep the response concise with 3-5 main concepts`;
  
  try {
    // Use the latest API endpoint for the model
    const apiVersion = 'v1';
    const apiUrl = `https://generativelanguage.googleapis.com/${apiVersion}/models/${model}:generateContent`;
    console.log('Sending request to Gemini API:', { apiUrl, model, temperature, maxOutputTokens });
    
    const response = await fetch(`${apiUrl}?key=${geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: parseFloat(temperature),
          maxOutputTokens: parseInt(maxOutputTokens, 10)
        }
      })
    });
    
    const responseData = await response.json();
    console.log('Gemini API response:', responseData);
    
    if (!response.ok) {
      console.error('Gemini API error:', responseData);
      throw new Error(responseData.error?.message || 'Failed to analyze text');
    }
    
    // Handle different response formats
    let content;
    if (responseData.candidates?.[0]?.content?.parts?.[0]?.text) {
      content = responseData.candidates[0].content.parts[0].text;
    } else if (responseData.candidates?.[0]?.content?.parts?.[0]?.functionCall?.args) {
      // Handle function calling response
      content = responseData.candidates[0].content.parts[0].functionCall.args;
    } else if (responseData.text) {
      // Handle direct text response
      content = responseData.text;
    }
    
    if (!content) {
      console.error('No content in Gemini response:', responseData);
      throw new Error('No content in API response. Please try again.');
    }
    
    // Extract JSON from the response (Gemini might add markdown code blocks)
    let jsonContent = content.trim();
    
    // Remove markdown code blocks if present
    if (jsonContent.startsWith('```json')) {
      jsonContent = jsonContent.replace(/^```json\s*|\s*```$/g, '');
    } else if (jsonContent.startsWith('```')) {
      jsonContent = jsonContent.replace(/^```\s*|\s*```$/g, '');
    }
    
    // Parse the response and ensure it has the correct structure
    try {
      // Try to find and extract JSON from the response
      let jsonString = jsonContent;
      
      // Try to extract JSON if it's wrapped in markdown code blocks
      const jsonMatch = jsonContent.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
      if (jsonMatch && jsonMatch[1]) {
        jsonString = jsonMatch[1].trim();
      }
      
      // Clean up common JSON issues
      jsonString = jsonString
        .replace(/^[^{]*/, '') // Remove anything before the first {
        .replace(/[^}]*$/, '')  // Remove anything after the last }
        .trim();
      
      // Try to fix common JSON issues
      try {
        // If the JSON is still not valid, try to fix common issues
        if (!isValidJson(jsonString)) {
          // Try to fix unescaped quotes and other common issues
          jsonString = jsonString
            .replace(/([{\[,]\s*)([a-zA-Z0-9_]+)(\s*:)/g, '$1"$2"$3') // Add quotes around unquoted keys
            .replace(/:\s*'([^']*)'/g, ': "$1"') // Replace single quotes with double quotes
            .replace(/,\s*([}\]])/g, '$1') // Remove trailing commas
            .replace(/([^\\])\\n/g, '$1\\n'); // Fix newlines
        }
        
        const result = JSON.parse(jsonString);
        
        // Validate the response structure
        if (!result.nodes || !Array.isArray(result.nodes) || !result.links || !Array.isArray(result.links)) {
          console.error('Invalid response format from Gemini:', result);
          throw new Error('Invalid response format from AI');
        }
        
        const response = {
          success: true,
          data: result,
          cached: false
        };
        
        // Cache the response
        responseCache.set(cacheKey, response);
        return response;
      } catch (e) {
        console.error('Error parsing JSON after cleanup:', e);
        // If we still can't parse it, try to extract just the nodes and links
        try {
          const nodesMatch = jsonContent.match(/"nodes"\s*:\s*(\[.*?\])/s);
          const linksMatch = jsonContent.match(/"links"\s*:\s*(\[.*?\])/s);
          
          if (nodesMatch && linksMatch) {
            const nodes = JSON.parse(nodesMatch[1]);
            const links = JSON.parse(linksMatch[1]);
            
            if (Array.isArray(nodes) && Array.isArray(links)) {
              const response = {
                success: true,
                data: { nodes, links },
                cached: false
              };
              // Cache the response
              responseCache.set(cacheKey, response);
              return response;
            }
          }
          throw e; // Re-throw if we couldn't extract nodes and links
        } catch (extractError) {
          console.error('Failed to extract nodes and links:', extractError);
          throw new Error(`Failed to parse AI response: ${e.message}. Response: ${jsonContent.substring(0, 200)}...`);
        }
      }
    } catch (e) {
      console.error('Error parsing AI response:', e, 'Raw response:', content);
      throw new Error(`Failed to parse AI response: ${e.message}. Please try again with different text.`);
    }
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
