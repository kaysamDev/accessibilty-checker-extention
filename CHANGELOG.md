# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-06

### Added

- Initial release of Accessibility Checker extension
- React 18 + Vite 5 + Tailwind CSS stack
- Browser Extension Manifest V3 support
- Content script for page scanning
- Interactive popup UI with category tabs
- Comprehensive accessibility checks:
  - Image alt text validation
  - Color contrast analysis (WCAG AA)
  - Keyboard accessibility detection
  - Semantic HTML structure validation
  - ARIA attributes checking
  - Form accessibility verification
- Issue severity levels (Critical, Serious, Moderate, Minor)
- Element highlighting feature
- Quick fix functionality for common issues
- Rescan capability
- Issue categorization (Images, Contrast, Keyboard, Semantic)
- Real-time statistics dashboard
- Responsive popup design (400x600px)
- Test page with intentional accessibility issues
- Comprehensive documentation (README, INSTALL, SETUP, ROADMAP)
- Icon generator HTML tool
- GitHub Actions CI/CD workflow
- MIT License

### Technical Details

- Chrome/Edge/Brave compatibility
- Shadow DOM support (basic)
- Efficient DOM traversal
- Contrast ratio calculation algorithm
- Element selector generation
- Temporal element highlighting (3s)
- Message passing between popup and content script

### Documentation

- Installation guide
- Setup instructions
- Contributing guidelines
- Development roadmap
- Test page for validation
- Icon creation guide

## [Unreleased]

### Planned

- Settings page for customization
- Export functionality (PDF/CSV)
- Historical tracking
- Batch scanning
- CI/CD integration
- Firefox and Safari support
- Additional WCAG AAA checks
- Performance optimizations

---

**Note**: This is version 1.0.0 - the initial release. Future versions will be documented here as they are released.
