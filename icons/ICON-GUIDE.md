# Creating Icons for Your Extension

Since browser extensions require PNG icons, you have several options:

## Option 1: Use the Icon Generator (Recommended)

1. Open `icon-generator.html` in your browser
2. Click each download button
3. Save the files to the `icons/` folder as:
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`

## Option 2: Use Online Tools

Visit any of these free icon generators:

- [Favicon.io](https://favicon.io/) - Generate from text or image
- [RealFaviconGenerator](https://realfavicongenerator.net/) - Comprehensive icon generator
- [IconGenerator.net](https://icongenerator.net/) - Simple online generator

## Option 3: Design Your Own

Use design tools like:

- **Figma** (free, web-based)
- **Canva** (free templates)
- **Adobe Illustrator** (professional)
- **GIMP** (free, open-source)

## Option 4: Convert the SVG

Use an SVG to PNG converter:

1. Open `icons/icon.svg` in a browser
2. Take screenshots at different sizes
3. Or use online converters like [SVGtoPNG](https://svgtopng.com/)

## Option 5: Use Placeholder Icons (Quick Start)

For quick testing, you can use simple colored squares:

1. Create 16x16, 48x48, and 128x128 blue squares in any image editor
2. Save them as PNG files in the `icons/` folder

## Verify Icons

Run this command to check which icons you have:

```bash
npm run icons
```

Once all three icons are in place, you can build and load the extension!

## Icon Design Tips

- **Keep it simple**: Icons should be recognizable at small sizes
- **Use high contrast**: Ensure the icon stands out
- **Brand colors**: Use consistent colors (we suggest blue/purple gradient)
- **Accessibility symbol**: Consider using the universal accessibility symbol (♿)
- **Test at all sizes**: Make sure your icon looks good at 16x16 pixels

## Recommended Icon Content

The current design features:

- Blue-to-purple gradient background
- White accessibility check symbol
- Circular border for cohesion

Feel free to customize to match your personal brand!
