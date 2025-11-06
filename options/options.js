document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const apiKeyInput = document.getElementById('gemini-api-key');
  const toggleApiKeyBtn = document.getElementById('toggle-api-key');
  const modelSelect = document.getElementById('model');
  const temperatureInput = document.getElementById('temperature');
  const temperatureValue = document.getElementById('temperature-value');
  const maxTokensInput = document.getElementById('max-tokens');
  const maxTokensValue = document.getElementById('max-tokens-value');
  const saveBtn = document.getElementById('save');
  const resetBtn = document.getElementById('reset');
  const statusEl = document.getElementById('status');

  // Toggle API key visibility
  let isApiKeyVisible = false;
  toggleApiKeyBtn.addEventListener('click', () => {
    isApiKeyVisible = !isApiKeyVisible;
    apiKeyInput.type = isApiKeyVisible ? 'text' : 'password';
    toggleApiKeyBtn.textContent = isApiKeyVisible ? '🙈' : '👁️';
  });

  // Update temperature value display
  temperatureInput.addEventListener('input', () => {
    temperatureValue.textContent = temperatureInput.value;
  });

  // Update max tokens value display
  maxTokensInput.addEventListener('input', () => {
    maxTokensValue.textContent = maxTokensInput.value;
  });

  // Load saved settings
  function loadSettings() {
    chrome.storage.sync.get({
      geminiApiKey: '',
      model: 'gemini-2.5-flash',
      temperature: 0.7,
      maxOutputTokens: 1000
    }, (settings) => {
      apiKeyInput.value = settings.geminiApiKey || '';
      modelSelect.value = settings.model || 'gemini-2.5-flash';
      temperatureInput.value = settings.temperature || 0.7;
      temperatureValue.textContent = settings.temperature || 0.7;
      maxTokensInput.value = settings.maxOutputTokens || 1000;
      maxTokensValue.textContent = settings.maxOutputTokens || 1000;
    });
  }

  // Save settings
  saveBtn.addEventListener('click', () => {
    const settings = {
      geminiApiKey: apiKeyInput.value.trim(),
      model: modelSelect.value,
      temperature: parseFloat(temperatureInput.value),
      maxOutputTokens: parseInt(maxTokensInput.value, 10)
    };

    // Basic validation
    if (settings.geminiApiKey && !settings.geminiApiKey.startsWith('AIza')) {
      showStatus('Please enter a valid Gemini API key', 'error');
      return;
    }

    // Save to Chrome storage
    chrome.storage.sync.set(settings, () => {
      showStatus('Settings saved successfully!', 'success');
      // Close the options page after a short delay
      setTimeout(() => window.close(), 1000);
    });
  });

  // Reset to defaults
  resetBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      chrome.storage.sync.set({
        geminiApiKey: '',
        model: 'gemini-pro',
        temperature: 0.7,
        maxOutputTokens: 1000
      }, () => {
        loadSettings();
        showStatus('Settings reset to defaults', 'success');
      });
    }
  });

  // Show status message
  function showStatus(message, type = 'success') {
    statusEl.textContent = message;
    statusEl.className = 'status';
    statusEl.classList.add(type);
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
      statusEl.className = 'status';
    }, 3000);
  }

  // Initialize
  loadSettings();
});
