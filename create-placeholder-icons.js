// Quick placeholder icon creator using Node.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create a simple base64 encoded PNG icon (blue square)
const createPlaceholderIcon = size => {
  // This is a simple base64 encoded blue square PNG
  const base64Data = {
    16: 'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAFUlEQVR42mNk+M/wn4ECwEi1AQwMAKCbAQWiCxidAAAAAElFTkSuQmCC',
    48: 'iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAFUlEQVRoge3BMQEAAADCoPVP7WsIoAAAeAwWAQBLKxoIoAAAAABJRU5ErkJggg==',
    128: 'iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAFUlEQVR42u3BMQEAAADCoPVP7WkJoAAAkAIBAf0C1gAAAABJRU5ErkJggg==',
  };
  return Buffer.from(base64Data[size] || base64Data[16], 'base64');
};

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir);
}

// Create placeholder icons
[16, 48, 128].forEach(size => {
  const iconPath = path.join(iconsDir, `icon${size}.png`);
  if (!fs.existsSync(iconPath)) {
    fs.writeFileSync(iconPath, createPlaceholderIcon(size));
    console.log(`✅ Created placeholder: icon${size}.png`);
  } else {
    console.log(`ℹ️  Already exists: icon${size}.png`);
  }
});

console.log('\n🎉 Placeholder icons created! Now run: npm run build');
