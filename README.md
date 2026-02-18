# Accessibility Checker Browser Extension

A powerful browser extension built with React, Vite, and Tailwind CSS that scans web pages for accessibility issues and provides quick fixes.

> **🚀 New here?** Start with [START-HERE.md](START-HERE.md) for a complete overview!

## Features

🔍 **Comprehensive Scanning**

- Missing alt text on images
- Color contrast issues
- Keyboard accessibility problems
- Semantic HTML violations
- ARIA attribute errors
- Form accessibility issues

🎨 **Beautiful UI**

- Modern, responsive design with Tailwind CSS
- Categorized issue tabs (All, Images, Contrast, Keyboard, Semantic)
- Severity indicators (Critical, Serious, Moderate, Minor)
- Real-time statistics

🔧 **Quick Fixes**

- Automatic fixes for common issues
- Element highlighting on the page
- Actionable recommendations

## Installation

### Development Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Build the extension**

   ```bash
   npm run build
   ```

3. **Load in Chrome/Edge**
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `dist` folder

### Production Build

```bash
npm run build
```

## Project Structure

```
accessibility-checker/
├── src/
│   ├── popup/
│   │   ├── Popup.jsx        # Main popup React component
│   │   └── main.jsx          # Popup entry point
│   ├── content/
│   │   └── content.js        # Content script for page scanning
│   ├── background/
│   │   └── background.js     # Background service worker
│   └── index.css             # Global styles with Tailwind
├── icons/                    # Extension icons (add your icons here)
├── manifest.json             # Extension manifest
├── popup.html                # Popup HTML template
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind configuration
└── package.json              # Dependencies
```

## Technologies Used

- **React 18** - UI framework
- **Vite 5** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Chrome Extensions Manifest V3** - Extension API

## Accessibility Checks

### 1. Image Accessibility

- Missing alt attributes
- Empty alt text validation
- Decorative image detection

### 2. Color Contrast

- WCAG AA compliance (4.5:1 for normal text, 3:1 for large text)
- Text and background color analysis
- Real-time contrast ratio calculation

### 3. Keyboard Accessibility

- Interactive elements without keyboard access
- Keyboard trap detection
- Tab order validation

### 4. Semantic HTML

- Proper heading hierarchy
- Missing landmark regions
- List markup validation

### 5. ARIA Attributes

- Valid ARIA roles
- Label reference validation
- Proper ARIA usage

### 6. Form Accessibility

- Input label associations
- Button text validation
- Form control accessibility

## Usage

1. Click the extension icon in your browser toolbar
2. The extension will automatically scan the current page
3. Review issues organized by category and severity
4. Click "Highlight" to locate the issue on the page
5. Click "Quick Fix" to automatically resolve fixable issues
6. Click "Rescan" to check for remaining issues

## Development

```bash
# Install dependencies
npm install

# Start development server (for testing React components)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Icons

Add your extension icons to the `icons/` folder:

- `icon16.png` - 16x16px
- `icon48.png` - 48x48px
- `icon128.png` - 128x128px

You can create simple icons or use a design tool. For quick testing, you can use placeholder icons.

## Contributing

Contributions are welcome! This extension demonstrates:

- Frontend craftsmanship with React
- Modern build tools (Vite)
- Accessibility best practices
- Browser extension development
- Clean, maintainable code

## License

MIT License - feel free to use this project for learning and portfolio purposes.

## Future Enhancements

- Export accessibility reports (PDF/CSV)
- Customizable rule sets
- Integration with CI/CD pipelines
- Multi-language support
- Performance optimizations
- Advanced WCAG AAA checks
- Screen reader simulation

---

**Built with ❤️ for inclusive web design**
