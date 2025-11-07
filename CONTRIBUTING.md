# Contributing to MindMeld

Thank you for your interest in contributing to MindMeld! We appreciate your time and effort in making this project better. Please take a moment to review these guidelines before submitting your contribution.

## 📋 Table of Contents

- [Code of Conduct](#-code-of-conduct)
- [Getting Started](#-getting-started)
- [How to Contribute](#-how-to-contribute)
  - [Reporting Bugs](#-reporting-bugs)
  - [Suggesting Enhancements](#-suggesting-enhancements)
  - [Your First Code Contribution](#-your-first-code-contribution)
  - [Pull Requests](#-pull-requests)
- [Development Setup](#-development-setup)
- [Code Style](#-code-style)
- [License](#-license)

## ✨ Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## 🚀 Getting Started

1. Fork the repository on GitHub
2. Clone your fork locally
   ```bash
   git clone https://github.com/your-username/MindMeld-AI-Highlight-to-Mindmap.git
   cd MindMeld-AI-Highlight-to-Mindmap
   ```
3. Install dependencies
   ```bash
   npm install
   ```
4. Create a branch for your changes
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 💡 How to Contribute

### 🐛 Reporting Bugs

- Use GitHub Issues to report bugs
- Include a clear title and description
- Provide steps to reproduce the issue
- Include browser and OS information
- If possible, add screenshots or screen recordings

### 💭 Suggesting Enhancements

- Open an issue with the "enhancement" label
- Clearly describe the feature or improvement
- Explain why this would be valuable to users
- Include any relevant examples or references

### 🛠 Your First Code Contribution

1. Look for issues labeled "good first issue" or "help wanted"
2. Comment on the issue to let others know you're working on it
3. Follow the development setup instructions
4. Make your changes and test thoroughly
5. Submit a pull request following the guidelines below

### 🔄 Pull Requests

1. Keep PRs focused on a single feature or bug fix
2. Write clear commit messages
3. Update the README.md if needed
4. Ensure all tests pass
5. Request review from at least one maintainer

## 🛠 Development Setup

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Chrome browser

### Building the Extension
```bash
# Install dependencies
npm install

# Build the extension
npm run build

# Load the extension in Chrome
# 1. Go to chrome://extensions/
# 2. Enable "Developer mode"
# 3. Click "Load unpacked" and select the 'dist' directory
```

### Testing
```bash
# Run tests
npm test

# Lint code
npm run lint
```

## 📏 Code Style

- Use 2 spaces for indentation
- Follow the [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- Write meaningful commit messages (see [Conventional Commits](https://www.conventionalcommits.org/))
- Keep lines under 100 characters
- Add comments for complex logic
- Update documentation when making changes

## 📄 License

By contributing to MindMeld, you agree that your contributions will be licensed under its [MIT License](LICENSE).

## 🙏 Thank You!

Your contributions to open source, large or small, make great projects like this possible. Thank you for being part of our community!
