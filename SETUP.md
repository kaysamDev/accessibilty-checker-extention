# Quick Start Guide

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Generate Icons (First Time Setup)

Open `icon-generator.html` in your browser and download the three icon files:

- icon16.png
- icon48.png
- icon128.png

Save them in the `icons/` folder.

### 3. Build the Extension

```bash
npm run build
```

This will create a `dist/` folder with all the extension files.

### 4. Load Extension in Chrome/Edge

1. Open your browser and go to:
   - **Chrome**: `chrome://extensions/`
   - **Edge**: `edge://extensions/`

2. Enable **Developer mode** (toggle in top-right corner)

3. Click **"Load unpacked"**

4. Select the `dist` folder from your project

5. The extension icon should appear in your toolbar!

### 5. Test the Extension

1. Navigate to any website
2. Click the extension icon in the toolbar
3. View accessibility issues found on the page
4. Try the "Highlight" and "Quick Fix" features

## Development Tips

### Hot Reload Development

While you can't hot-reload extensions directly, you can:

1. Make changes to your code
2. Run `npm run build`
3. Go to `chrome://extensions/`
4. Click the refresh icon on your extension card

### Debugging

**Popup debugging:**

- Right-click the extension icon → "Inspect popup"

**Content script debugging:**

- Open DevTools on any webpage (F12)
- Check the Console for messages

**Background script debugging:**

- Go to `chrome://extensions/`
- Click "Inspect views: service worker"

## Common Issues

### Extension doesn't appear

- Make sure you selected the `dist` folder, not the project root
- Check that `npm run build` completed successfully

### Icons not showing

- Run the icon generator and save icons to `icons/` folder
- Rebuild with `npm run build`

### Issues not displaying

- Check browser console for errors
- Make sure you're on a normal webpage (extensions don't work on chrome:// or edge:// pages)

## File Structure After Build

```
dist/
├── popup.html          # Extension popup UI
├── popup.js            # React popup bundle
├── content.js          # Content script
├── background.js       # Service worker
├── index.css           # Tailwind styles
└── icons/              # Extension icons
```

## Testing on Different Sites

Try the extension on various sites to see different issues:

- **News sites**: Often have contrast and image issues
- **Forms**: Test input label detection
- **Documentation**: Check heading hierarchy
- **Landing pages**: Look for keyboard accessibility issues

## Next Steps

- Customize the UI colors in `src/popup/Popup.jsx`
- Add more accessibility checks in `src/content/content.js`
- Improve the scanning algorithm
- Add export functionality for reports
- Create a settings page

Happy coding! 🚀
