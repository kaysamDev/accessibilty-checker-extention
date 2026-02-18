# 🚀 Installation & Usage Guide

## Prerequisites

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)
- **Chrome**, **Edge**, or **Brave** browser

## Step-by-Step Installation

### 1️⃣ Install Dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

This will install:

- React 18
- Vite 5
- Tailwind CSS 3
- TypeScript definitions for Chrome APIs

### 2️⃣ Create Extension Icons

You need three PNG icons (16x16, 48x48, and 128x128 pixels).

**Quick method:**

1. Open `icon-generator.html` in your browser
2. Click the three download buttons
3. Save each file to the `icons/` folder

**Verify your icons:**

```bash
npm run icons
```

See `icons/ICON-GUIDE.md` for alternative methods.

### 3️⃣ Build the Extension

```bash
npm run build
```

This creates a `dist/` folder containing:

- Compiled React application
- Content scripts
- Background service worker
- All necessary assets

### 4️⃣ Load Extension in Browser

#### Chrome / Edge / Brave

1. Open your browser
2. Navigate to the extensions page:
   - **Chrome**: `chrome://extensions/`
   - **Edge**: `edge://extensions/`
   - **Brave**: `brave://extensions/`
3. Enable **"Developer mode"** (toggle in top-right corner)
4. Click **"Load unpacked"**
5. Navigate to and select the `dist` folder
6. The extension icon should appear in your toolbar!

#### Pin the Extension (Recommended)

1. Click the puzzle icon (🧩) in your browser toolbar
2. Find "Accessibility Checker"
3. Click the pin icon to keep it visible

### 5️⃣ Test the Extension

#### Use the Test Page

1. Open `test-page.html` in your browser
2. Click the Accessibility Checker extension icon
3. View the detected issues (should find 9+ intentional issues)
4. Try the "Highlight" and "Quick Fix" features

#### Test on Real Websites

Navigate to any website and click the extension icon to scan for accessibility issues.

---

## 🎯 How to Use

### Scanning a Page

1. Navigate to any webpage
2. Click the extension icon in your toolbar
3. The extension automatically scans the page
4. Results appear instantly in the popup

### Understanding Results

#### Issue Categories

- **🖼️ Images**: Alt text and image accessibility
- **🎨 Contrast**: Color contrast ratios (WCAG compliance)
- **⌨️ Keyboard**: Keyboard navigation issues
- **📝 Semantic**: HTML structure and semantics
- **All**: View all issues together

#### Severity Levels

- **Critical** (Red): Major accessibility barriers
- **Serious** (Orange): Significant issues affecting users
- **Moderate** (Yellow): Important but not critical
- **Minor** (Blue): Best practice recommendations

### Taking Action

#### Highlight Issues

Click the **"📍 Highlight"** button to:

- Visually locate the element on the page
- Auto-scroll to bring it into view
- Show a red overlay for 3 seconds

#### Quick Fix

Click the **"🔧 Quick Fix"** button to:

- Automatically resolve simple issues
- Example: Add missing alt attributes
- Example: Fix positive tabindex values

Not all issues have quick fixes - some require manual intervention.

#### Rescan

After making changes (manually or via quick fix), click **"🔄 Rescan"** to:

- Re-analyze the page
- Update the issues list
- Verify your fixes worked

---

## 🛠️ Development Workflow

### Making Changes

1. Edit files in `src/` folder
2. Run `npm run build` to rebuild
3. Go to browser extensions page
4. Click refresh icon (🔄) on the extension card
5. Reload any open tabs to see changes

### File Structure

```
src/
├── popup/
│   ├── Popup.jsx        # Main UI component
│   └── main.jsx         # Popup entry point
├── content/
│   └── content.js       # Page scanning logic
├── background/
│   └── background.js    # Background tasks
└── index.css            # Global styles
```

### Key Files to Customize

- **UI Changes**: Edit `src/popup/Popup.jsx`
- **New Checks**: Add to `src/content/content.js`
- **Styles**: Modify `src/index.css` or use Tailwind classes
- **Extension Config**: Update `manifest.json`

### Development Commands

```bash
# Install dependencies
npm install

# Build extension
npm run build

# Check icon status
npm run icons

# Preview (for testing React components)
npm run preview
```

---

## 🐛 Troubleshooting

### Extension Doesn't Appear

- ✅ Ensure you ran `npm run build`
- ✅ Check you selected the `dist` folder (not root)
- ✅ Look for build errors in the terminal
- ✅ Try reloading the extension

### Icons Not Showing

- ✅ Verify PNG files exist in `icons/` folder
- ✅ Run `npm run icons` to check
- ✅ Rebuild with `npm run build`
- ✅ Refresh the extension

### No Issues Detected

- ✅ Check browser console (F12) for errors
- ✅ Extensions don't work on browser internal pages (chrome://, edge://)
- ✅ Try the included `test-page.html`
- ✅ Reload the page and rescan

### Popup Doesn't Open

- ✅ Right-click extension icon → "Inspect popup" to see errors
- ✅ Check if React compiled correctly
- ✅ Rebuild and refresh the extension

### Changes Not Appearing

- ✅ Run `npm run build` after each change
- ✅ Click refresh on extension card
- ✅ Reload all tabs where you're testing

---

## 📚 Next Steps

### Customize the Extension

1. **Change colors**: Edit Tailwind classes in `Popup.jsx`
2. **Add checks**: Extend the checker in `content.js`
3. **Improve UI**: Enhance the popup interface
4. **Add features**: Export reports, settings page, etc.

### Share Your Work

1. **GitHub**: Create a repository and push your code
2. **Portfolio**: Add to your developer portfolio
3. **Chrome Web Store**: Publish for others to use
4. **Blog**: Write about your experience building it

### Learn More

- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 🎓 What You've Built

This extension demonstrates:

- ✅ **Browser Extension Development** (Manifest V3)
- ✅ **Modern React** (Hooks, State Management)
- ✅ **Build Tools** (Vite Configuration)
- ✅ **CSS Frameworks** (Tailwind CSS)
- ✅ **DOM Manipulation** (Content Scripts)
- ✅ **Accessibility Knowledge** (WCAG Standards)
- ✅ **Chrome APIs** (Messaging, Tabs, Scripting)

Perfect for your portfolio! 🌟

---

**Need help?** Check `ROADMAP.md` for future features or `README.md` for project overview.

Happy accessibility checking! ♿️✨
