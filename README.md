# MindMeld – AI Highlight-to-Mindmap

A Chrome extension that converts highlighted text into an interactive AI-powered mindmap.

## Features

- Highlight any text on a webpage and right-click to convert it into a mindmap
- Interactive, draggable nodes with force-directed layout
- AI-powered topic extraction (currently using mock data)
- Clean, modern UI with smooth animations
- Export functionality (coming soon)

## Installation

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the `mindmeld` directory

## Usage

1. Highlight any text on a webpage
2. Right-click and select "Convert to AI Mindmap"
3. The extension popup will open with your mindmap
4. Interact with the mindmap by dragging nodes

## Development

### Project Structure

- `background.js` - Handles context menu and messaging
- `popup/` - Contains the mindmap visualization
  - `popup.html` - Popup UI structure
  - `popup.js` - Mindmap rendering and interaction logic
  - `popup.css` - Styling for the popup
- `libs/` - Third-party libraries (D3.js)
- `icons/` - Extension icons

### Adding AI Integration

To integrate with OpenAI's API:

1. Get an API key from [OpenAI](https://platform.openai.com/)
2. Update the `background.js` file to make actual API calls
3. Update the prompt in the message handler to better suit your needs

## License

MIT
