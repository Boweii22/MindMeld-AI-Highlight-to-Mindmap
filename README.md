# MindMeld – AI Highlight-to-Mindmap
<img width="1920" height="1440" alt="348shots_so" src="https://github.com/user-attachments/assets/ccacb70c-6d1a-48ba-9b97-945d50ce2881" />


[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/your-extension-id-here?color=blue&label=Chrome%20Web%20Store)](https://chrome.google.com/webstore/detail/mindmeld-ai-highlight-to/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Transform your highlighted text into beautiful, interactive mindmaps with the power of Google's Gemini AI. MindMeld helps you visualize and organize your thoughts, research, and ideas in a dynamic and intuitive way.

## ✨ Features

- **AI-Powered Analysis**: Leverages Google's Gemini AI to extract key concepts and relationships
- **Interactive Visualization**: Dynamic, draggable nodes with force-directed layout
- **One-Click Generation**: Convert any highlighted text to a mindmap with a single right-click
- **Responsive Design**: Works seamlessly across different screen sizes
- **Dark/Light Mode**: Automatically adapts to your system theme

## 🚀 Installation

1. **Chrome Web Store** (Recommended):
   - Visit the [Chrome Web Store](https://chrome.google.com/webstore/detail/mindmeld-ai-highlight-to/)
   - Click "Add to Chrome"
   - Confirm the installation

2. **Manual Installation**:
   ```bash
   git clone https://github.com/Boweii22/MindMeld-AI-Highlight-to-Mindmap.git
   cd MindMeld-AI-Highlight-to-Mindmap
   ```
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right)
   - Click "Load unpacked" and select the extension directory

## 🎯 How to Use

1. Highlight text on any webpage
2. Right-click and select "Convert to AI Mindmap"
3. Watch as your text transforms into an interactive mindmap
4. Click and drag nodes to reorganize
5. Use the refresh button to update with new text

## ⚙️ Configuration

Access settings by:
1. Clicking the extension icon
2. Selecting "Options"

Available settings:
- **Gemini API Key**: Your Google Gemini API key (required)
- **AI Model**: Choose between different Gemini models (default: gemini-2.5-flash)
- **Temperature**: Control the creativity of the AI (0.0 to 1.0)
- **Max Tokens**: Limit the response size (100-1000)

## 🤖 API Key Setup

1. Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Open the extension options
3. Paste your API key and save

## 🛠️ Development

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Chrome browser

### Project Structure

- `background.js` - Handles context menu, API calls, and messaging
- `popup/` - Contains the mindmap visualization
  - `popup.html` - Popup UI structure
  - `popup.js` - Mindmap rendering and interaction logic
  - `popup.css` - Styling for the popup
- `options/` - Extension settings page
- `libs/` - Third-party libraries (D3.js)
- `icons/` - Extension icons

### Setup
```bash
git clone https://github.com/Boweii22/MindMeld-AI-Highlight-to-Mindmap.git
cd MindMeld-AI-Highlight-to-Mindmap
npm install
```

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Powered by [Google Gemini AI](https://ai.google.dev/)
- Visualization powered by [D3.js](https://d3js.org/)
- Icons from [Material Icons](https://fonts.google.com/icons)

## 🤝 Contributing

Contributions are welcome! Please read our [contributing guidelines](CONTRIBUTING.md) to get started.

---

Made with ❤️ by [Tombri Bowei]
