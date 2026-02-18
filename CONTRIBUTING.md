# Contributing to Accessibility Checker

Thank you for your interest in contributing! 🎉

## How to Contribute

### Reporting Bugs

1. Check if the bug already exists in [Issues](../../issues)
2. Create a new issue with:
   - Clear title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Browser and OS version

### Suggesting Features

1. Check if the feature is already in [ROADMAP.md](ROADMAP.md)
2. Open a new issue with tag `enhancement`
3. Describe the feature and use case
4. Explain why it would be valuable

### Submitting Code

#### Getting Started

1. Fork the repository
2. Clone your fork
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test thoroughly
6. Commit with clear messages
7. Push to your fork
8. Open a Pull Request

#### Code Guidelines

- Use meaningful variable and function names
- Comment complex logic
- Follow existing code style
- Keep functions small and focused
- Test in multiple browsers
- Update documentation if needed

#### Commit Messages

- Use present tense: "Add feature" not "Added feature"
- Be descriptive but concise
- Reference issues: "Fix #123: Fix contrast calculation"

#### Pull Request Process

1. Update README.md if needed
2. Update ROADMAP.md to mark completed features
3. Ensure all checks pass
4. Request review from maintainers
5. Address feedback promptly

### Development Setup

See [INSTALL.md](INSTALL.md) for detailed setup instructions.

Quick start:

```bash
npm install
npm run build
```

### Testing

- Test with the included `test-page.html`
- Test on various websites
- Test in Chrome, Edge, and Brave
- Verify quick fixes work correctly
- Check for console errors

### Adding New Accessibility Checks

1. Add check function in `src/content/content.js`
2. Call it from the `scan()` method
3. Use appropriate severity level
4. Provide clear descriptions
5. Add helpful recommendations
6. Include quick fix if possible

### Improving UI

1. Edit `src/popup/Popup.jsx`
2. Use existing Tailwind classes
3. Maintain responsive design
4. Test at different popup sizes
5. Ensure keyboard navigation works

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help others learn and grow

## Questions?

Open an issue with the `question` tag or start a discussion.

Thank you for making the web more accessible! ♿️
