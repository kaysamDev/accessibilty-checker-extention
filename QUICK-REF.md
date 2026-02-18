# 🚀 Quick Reference

## Common Commands

```bash
# Install dependencies
npm install

# Check icon status
npm run icons

# Build extension
npm run build

# Start dev server (React only)
npm run dev

# Preview build
npm run preview
```

---

## 📁 Key Files

| File                           | Purpose            |
| ------------------------------ | ------------------ |
| `src/popup/Popup.jsx`          | Main UI component  |
| `src/content/content.js`       | Page scanner logic |
| `src/background/background.js` | Background tasks   |
| `manifest.json`                | Extension config   |
| `vite.config.js`               | Build config       |

---

## 🔧 Quick Tasks

### Change UI Colors

Edit Tailwind classes in `src/popup/Popup.jsx`:

```jsx
// Example: Change header gradient
className = 'bg-gradient-to-r from-blue-600 to-purple-600';
// Change to:
className = 'bg-gradient-to-r from-green-600 to-teal-600';
```

### Add New Accessibility Check

In `src/content/content.js`:

```javascript
// 1. Create check function
checkNewThing() {
  const elements = document.querySelectorAll('selector');
  elements.forEach(element => {
    this.addIssue({
      type: 'semantic',
      severity: 'serious',
      title: 'Issue title',
      description: 'What\'s wrong',
      element: this.getElementSelector(element),
      elementRef: element,
      recommendation: 'How to fix',
      fixable: false
    });
  });
}

// 2. Call from scan()
scan() {
  // ... existing checks
  this.checkNewThing(); // Add here
  return this.issues;
}
```

### Test Your Extension

1. Make changes
2. Run `npm run build`
3. Go to `chrome://extensions/`
4. Click refresh icon (🔄)
5. Reload test page
6. Click extension icon

---

## 🐛 Debug Tips

### Popup Not Working

```javascript
// Right-click extension icon → Inspect popup
// Check console for errors
```

### Content Script Issues

```javascript
// On any page: F12 → Console
// Look for Accessibility Checker messages
```

### Build Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📍 Browser Paths

| Browser | Extensions Page        |
| ------- | ---------------------- |
| Chrome  | `chrome://extensions/` |
| Edge    | `edge://extensions/`   |
| Brave   | `brave://extensions/`  |

---

## ✅ Pre-Commit Checklist

- [ ] Code builds without errors
- [ ] Tested in browser
- [ ] No console errors
- [ ] Quick fixes work
- [ ] Documentation updated
- [ ] Icons present

---

## 🎨 Customization Points

### Colors (Tailwind classes)

- **Primary**: `blue-600`, `purple-600`
- **Success**: `green-500`
- **Warning**: `yellow-500`
- **Error**: `red-500`

### Sizes

- **Popup**: 400x600px (in Popup.jsx)
- **Icons**: 16, 48, 128px

### Severity Levels

- **critical**: Red
- **serious**: Orange
- **moderate**: Yellow
- **minor**: Blue

---

## 🔗 Quick Links

- [Full Install Guide](INSTALL.md)
- [Setup Instructions](SETUP.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Roadmap](ROADMAP.md)
- [Project Summary](PROJECT-SUMMARY.md)

---

## 💡 Pro Tips

1. **Pin the extension** to toolbar for easy access
2. **Use test-page.html** for consistent testing
3. **Check console** for helpful debug messages
4. **Rebuild after every change** - extensions don't hot-reload
5. **Test on multiple sites** for comprehensive validation

---

**Quick help**: If stuck, check [INSTALL.md](INSTALL.md) troubleshooting section!
