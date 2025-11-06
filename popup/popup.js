document.addEventListener('DOMContentLoaded', async () => {
  const mindmapEl = document.getElementById('mindmap');
  const statusEl = document.getElementById('status');
  const errorEl = document.getElementById('error');
  const exportBtn = document.getElementById('export-btn');
  const refreshBtn = document.getElementById('refresh-btn');

  // Initialize D3 force-directed graph
  let width = mindmapEl.clientWidth;
  let height = mindmapEl.clientHeight - 50; // Account for header
  
  const svg = d3.select('#mindmap')
    .append('svg')
    .attr('width', '100%')
    .attr('height', '100%')
    .call(d3.zoom().on('zoom', (event) => {
      svg.attr('transform', event.transform);
    }))
    .append('g');

  const simulation = d3.forceSimulation()
    .force('link', d3.forceLink().id(d => d.id).distance(100))
    .force('charge', d3.forceManyBody().strength(-300))
    .force('center', d3.forceCenter(width / 2, height / 2))
    .force('collision', d3.forceCollide().radius(60));

  // Load and analyze the selected text
  async function loadMindmap() {
    try {
      showLoading();
      console.log('Loading mindmap...');
      
      // First try to get the selected text from the active tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      console.log('Active tab:', tab?.url);
      
      // If we have an active tab, try to get the selected text
      if (tab && tab.id) {
        try {
          console.log('Attempting to get selected text...');
          // Execute script in the active tab to get the selected text
          const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
              const selection = window.getSelection();
              console.log('Selection:', selection.toString().trim());
              return selection.toString().trim();
            }
          });
          
          const selectedText = results?.[0]?.result;
          console.log('Selected text:', selectedText);
          
          if (selectedText) {
            // Store the selected text for future use
            await chrome.storage.local.set({ selectedText });
            console.log('Sending text for analysis...');
            
            // Send message to background script to analyze text
            try {
              const response = await chrome.runtime.sendMessage({
                action: 'analyzeText',
                text: selectedText
              });
              
              console.log('Received response from background:', response);
              
              if (response && response.success) {
                console.log('Rendering mindmap with data:', response.data);
                renderMindmap(response.data);
                return;
              } else {
                throw new Error(response?.error || 'Failed to analyze text. No success flag in response.');
              }
            } catch (error) {
              console.error('Error in API call:', error);
              throw new Error(`API Error: ${error.message}`);
            }
          } else {
            console.warn('No text was selected');
          }
        } catch (error) {
          console.error('Error getting selection:', error);
          // Continue to check stored text if direct selection fails
        }
      } else {
        console.warn('No active tab found');
      }
      
      // Fallback to stored text if direct selection fails
      console.log('Falling back to stored text...');
      const { selectedText } = await chrome.storage.local.get('selectedText');
      console.log('Stored text:', selectedText);
      
      if (!selectedText) {
        throw new Error('No text selected. Please highlight text on the page and try again.');
      }
      
      // Send message to background script to analyze text
      console.log('Sending stored text for analysis...');
      const response = await chrome.runtime.sendMessage({
        action: 'analyzeText',
        text: selectedText
      });

      console.log('Stored text analysis response:', response);

      if (response && response.success) {
        renderMindmap(response.data);
      } else {
        const errorMsg = response?.error || 'Failed to analyze text. Please try again.';
        console.error('Analysis failed:', errorMsg);
        throw new Error(errorMsg);
      }
    } catch (error) {
      console.error('Error:', error);
      showError(error.message || 'An error occurred while generating the mindmap.');
    }
  }

  // Render the mindmap using D3
  function renderMindmap(graphData) {
    hideLoading();
    
    // Clear previous graph
    svg.selectAll('*').remove();

    // Create links
    const link = svg.append('g')
      .selectAll('line')
      .data(graphData.links)
      .enter().append('line')
      .attr('class', 'link');

    // Create nodes
    const node = svg.append('g')
      .selectAll('.node')
      .data(graphData.nodes)
      .enter().append('g')
      .attr('class', 'node')
      .call(d3.drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended));

    // Add circles to nodes
    node.append('circle')
      .attr('r', 10)
      .style('fill', d => getNodeColor(d.group));

    // Add text labels
    node.append('text')
      .attr('dx', 12)
      .attr('dy', '.35em')
      .text(d => d.id);

    // Update simulation
    simulation
      .nodes(graphData.nodes)
      .on('tick', ticked);

    simulation.force('link')
      .links(graphData.links);

    function ticked() {
      link
        .attr('x1', d => d.source.x)
        .attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x)
        .attr('y2', d => d.target.y);

      node.attr('transform', d => `translate(${d.x},${d.y})`);
    }
  }

  // Helper function to get node color based on group
  function getNodeColor(group) {
    const colors = {
      'core': '#1a73e8',
      'AI': '#34a853',
      'Machine Learning': '#fbbc04',
      'default': '#9e9e9e'
    };
    return colors[group] || colors['default'];
  }

  // Drag functions for interactive nodes
  function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart();
    d.fx = d.x;
    d.fy = d.y;
  }

  function dragged(event, d) {
    d.fx = event.x;
    d.fy = event.y;
  }

  function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    d.fx = null;
    d.fy = null;
  }

  // UI Helpers
  function showLoading() {
    statusEl.classList.remove('hidden');
    errorEl.classList.add('hidden');
    mindmapEl.classList.add('hidden');
  }

  function hideLoading() {
    statusEl.classList.add('hidden');
    mindmapEl.classList.remove('hidden');
  }

  function showError(message) {
    errorEl.textContent = `⚠️ ${message}`;
    errorEl.classList.remove('hidden');
    statusEl.classList.add('hidden');
  }

  // Event Listeners
  exportBtn.addEventListener('click', () => {
    // TODO: Implement export functionality
    alert('Export functionality coming soon!');
  });

  refreshBtn.addEventListener('click', async () => {
    try {
      showLoading();
      // Clear any previous errors
      errorEl.classList.add('hidden');
      
      // Get the current tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (tab && tab.id) {
        // Try to get fresh selection
        const results = await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: () => window.getSelection().toString().trim()
        });
        
        const selectedText = results?.[0]?.result;
        
        if (selectedText) {
          // Store the new selection
          await chrome.storage.local.set({ selectedText });
          // Load with the new selection
          await loadMindmap();
        } else {
          // If no new selection, try to use the stored one
          const { selectedText: storedText } = await chrome.storage.local.get('selectedText');
          if (storedText) {
            // Re-analyze the stored text
            const response = await chrome.runtime.sendMessage({
              action: 'analyzeText',
              text: storedText
            });
            
            if (response && response.success) {
              renderMindmap(response.data);
            } else {
              throw new Error(response?.error || 'Failed to re-analyze text');
            }
          } else {
            throw new Error('No text selected. Please highlight some text and try again.');
          }
        }
      } else {
        throw new Error('No active tab found. Please try again with an active tab.');
      }
    } catch (error) {
      console.error('Refresh error:', error);
      showError(error.message || 'Failed to refresh mindmap. Please try again.');
    }
  });

  // Handle window resize
  window.addEventListener('resize', () => {
    width = mindmapEl.clientWidth;
    height = mindmapEl.clientHeight - 50;
    simulation.force('center', d3.forceCenter(width / 2, height / 2));
    simulation.alpha(0.3).restart();
  });

  // Initial load
  loadMindmap();
});
