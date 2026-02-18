// Accessibility Checker Content Script
// This script runs on every page and performs accessibility checks

class AccessibilityChecker {
  constructor() {
    this.issues = [];
    this.highlightedElements = [];
  }

  // Main scan function
  scan() {
    this.issues = [];
    this.clearHighlights();

    // Run all checks
    this.checkImages();
    this.checkContrast();
    this.checkKeyboardAccessibility();
    this.checkSemanticHTML();
    this.checkARIA();
    this.checkForms();

    return this.issues;
  }

  // Check for missing alt text on images
  checkImages() {
    const images = document.querySelectorAll('img');
    images.forEach((img, index) => {
      const hasAlt = img.hasAttribute('alt');
      const altText = img.getAttribute('alt');

      if (!hasAlt || altText === null) {
        this.addIssue({
          type: 'images',
          severity: 'serious',
          title: 'Image missing alt attribute',
          description: 'Images must have an alt attribute for screen readers.',
          element: this.getElementSelector(img),
          elementRef: img,
          recommendation:
            'Add a descriptive alt attribute: <img src="..." alt="Description of image">',
          fixable: true,
          fix: () => {
            const description = img.src.split('/').pop().split('.')[0].replace(/[-_]/g, ' ');
            img.setAttribute('alt', description || 'Image');
          },
        });
      } else if (altText.trim() === '' && img.getAttribute('role') !== 'presentation') {
        // Empty alt is okay for decorative images, but should be intentional
        this.addIssue({
          type: 'images',
          severity: 'moderate',
          title: 'Image has empty alt text',
          description: 'Empty alt text should only be used for decorative images.',
          element: this.getElementSelector(img),
          elementRef: img,
          recommendation:
            'Either add descriptive alt text or add role="presentation" for decorative images.',
          fixable: false,
        });
      }
    });
  }

  // Check color contrast
  checkContrast() {
    const textElements = document.querySelectorAll(
      'p, h1, h2, h3, h4, h5, h6, span, a, button, label, li'
    );

    textElements.forEach(element => {
      if (element.offsetWidth === 0 || element.offsetHeight === 0) return; // Skip hidden elements

      const styles = window.getComputedStyle(element);
      const bgColor = this.getBackgroundColor(element);
      const textColor = styles.color;

      const ratio = this.getContrastRatio(textColor, bgColor);
      const fontSize = parseFloat(styles.fontSize);
      const fontWeight = parseInt(styles.fontWeight) || 400;

      // WCAG AA requires 4.5:1 for normal text, 3:1 for large text (18pt or 14pt bold)
      const isLargeText = fontSize >= 18 || (fontSize >= 14 && fontWeight >= 700);
      const requiredRatio = isLargeText ? 3 : 4.5;

      if (ratio < requiredRatio) {
        this.addIssue({
          type: 'contrast',
          severity: ratio < 3 ? 'serious' : 'moderate',
          title: `Insufficient color contrast (${ratio.toFixed(2)}:1)`,
          description: `Text contrast ratio is below WCAG AA standards. Required: ${requiredRatio}:1, Found: ${ratio.toFixed(2)}:1`,
          element: this.getElementSelector(element),
          elementRef: element,
          recommendation: `Increase contrast between text (${textColor}) and background (${bgColor}).`,
          fixable: false,
        });
      }
    });
  }

  // Check keyboard accessibility
  checkKeyboardAccessibility() {
    // Check for interactive elements without proper keyboard access
    const interactiveElements = document.querySelectorAll(
      'div[onclick], span[onclick], a:not([href])'
    );

    interactiveElements.forEach(element => {
      const tabIndex = element.getAttribute('tabindex');
      const role = element.getAttribute('role');

      if (!role && tabIndex !== '0') {
        this.addIssue({
          type: 'keyboard',
          severity: 'serious',
          title: 'Interactive element not keyboard accessible',
          description: 'Element has click handler but is not keyboard accessible.',
          element: this.getElementSelector(element),
          elementRef: element,
          recommendation:
            'Add tabindex="0" and a role attribute, or use a <button> element instead.',
          fixable: true,
          fix: () => {
            element.setAttribute('tabindex', '0');
            if (!element.getAttribute('role')) {
              element.setAttribute('role', 'button');
            }
          },
        });
      }
    });

    // Check for keyboard traps
    const focusableElements = document.querySelectorAll(
      'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    focusableElements.forEach(element => {
      const tabIndex = parseInt(element.getAttribute('tabindex') || '0');
      if (tabIndex > 0) {
        this.addIssue({
          type: 'keyboard',
          severity: 'moderate',
          title: 'Positive tabindex creates keyboard trap',
          description: 'Using positive tabindex values disrupts natural tab order.',
          element: this.getElementSelector(element),
          elementRef: element,
          recommendation:
            'Remove positive tabindex or set to 0. Let DOM order determine tab sequence.',
          fixable: true,
          fix: () => {
            element.setAttribute('tabindex', '0');
          },
        });
      }
    });
  }

  // Check semantic HTML
  checkSemanticHTML() {
    // Check for proper heading hierarchy
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    let lastLevel = 0;

    headings.forEach(heading => {
      const level = parseInt(heading.tagName[1]);

      if (lastLevel > 0 && level > lastLevel + 1) {
        this.addIssue({
          type: 'semantic',
          severity: 'moderate',
          title: 'Heading hierarchy skipped',
          description: `Heading jumps from h${lastLevel} to h${level}, skipping levels.`,
          element: this.getElementSelector(heading),
          elementRef: heading,
          recommendation: "Maintain proper heading hierarchy. Don't skip levels.",
          fixable: false,
        });
      }

      lastLevel = level;
    });

    // Check for missing main landmark
    const main = document.querySelector('main, [role="main"]');
    if (!main) {
      this.addIssue({
        type: 'semantic',
        severity: 'moderate',
        title: 'Missing main landmark',
        description: 'Page should have a <main> element or role="main".',
        element: '<body>',
        recommendation: 'Wrap main content in <main> element for better navigation.',
        fixable: false,
      });
    }

    // Check for lists not using list elements
    const listLikeElements = document.querySelectorAll('div, span');
    listLikeElements.forEach(element => {
      const text = element.textContent;
      if (text && (text.trim().match(/^[\d]+\./) || text.trim().match(/^[•\-\*]/))) {
        const parent = element.parentElement;
        if (parent && !['UL', 'OL', 'LI'].includes(parent.tagName)) {
          this.addIssue({
            type: 'semantic',
            severity: 'minor',
            title: 'List-like content not using proper list markup',
            description:
              "Content appears to be a list but doesn't use <ul>, <ol>, or <li> elements.",
            element: this.getElementSelector(element),
            elementRef: element,
            recommendation: 'Use proper list elements (<ul>, <ol>, <li>) for list content.',
            fixable: false,
          });
        }
      }
    });
  }

  // Check ARIA usage
  checkARIA() {
    const elementsWithAria = document.querySelectorAll(
      '[role], [aria-label], [aria-labelledby], [aria-describedby]'
    );

    elementsWithAria.forEach(element => {
      const role = element.getAttribute('role');
      const ariaLabel = element.getAttribute('aria-label');
      const ariaLabelledby = element.getAttribute('aria-labelledby');

      // Check for invalid ARIA roles
      const validRoles = [
        'alert',
        'alertdialog',
        'application',
        'article',
        'banner',
        'button',
        'checkbox',
        'complementary',
        'contentinfo',
        'dialog',
        'document',
        'form',
        'grid',
        'gridcell',
        'heading',
        'img',
        'link',
        'list',
        'listbox',
        'listitem',
        'main',
        'menu',
        'menubar',
        'menuitem',
        'navigation',
        'presentation',
        'progressbar',
        'radio',
        'region',
        'row',
        'rowgroup',
        'search',
        'slider',
        'spinbutton',
        'status',
        'tab',
        'tablist',
        'tabpanel',
        'textbox',
        'timer',
        'toolbar',
        'tooltip',
        'tree',
        'treegrid',
        'treeitem',
      ];

      if (role && !validRoles.includes(role)) {
        this.addIssue({
          type: 'semantic',
          severity: 'serious',
          title: 'Invalid ARIA role',
          description: `"${role}" is not a valid ARIA role.`,
          element: this.getElementSelector(element),
          elementRef: element,
          recommendation: 'Use a valid ARIA role or remove the role attribute.',
          fixable: false,
        });
      }

      // Check for aria-labelledby pointing to non-existent element
      if (ariaLabelledby) {
        const labelElement = document.getElementById(ariaLabelledby);
        if (!labelElement) {
          this.addIssue({
            type: 'semantic',
            severity: 'serious',
            title: 'aria-labelledby references non-existent element',
            description: `aria-labelledby="${ariaLabelledby}" points to an element that doesn't exist.`,
            element: this.getElementSelector(element),
            elementRef: element,
            recommendation: 'Ensure the ID referenced by aria-labelledby exists in the document.',
            fixable: false,
          });
        }
      }
    });
  }

  // Check form accessibility
  checkForms() {
    const inputs = document.querySelectorAll('input:not([type="hidden"]), select, textarea');

    inputs.forEach(input => {
      const id = input.getAttribute('id');
      const ariaLabel = input.getAttribute('aria-label');
      const ariaLabelledby = input.getAttribute('aria-labelledby');
      const label = id ? document.querySelector(`label[for="${id}"]`) : null;

      if (!label && !ariaLabel && !ariaLabelledby) {
        this.addIssue({
          type: 'semantic',
          severity: 'serious',
          title: 'Form input missing label',
          description: 'Form controls must have associated labels.',
          element: this.getElementSelector(input),
          elementRef: input,
          recommendation: 'Add a <label> with for attribute, or use aria-label.',
          fixable: false,
        });
      }
    });

    // Check for buttons without text
    const buttons = document.querySelectorAll('button, input[type="submit"], input[type="button"]');
    buttons.forEach(button => {
      const hasText = button.textContent.trim().length > 0;
      const hasAriaLabel = button.getAttribute('aria-label');
      const hasTitle = button.getAttribute('title');

      if (!hasText && !hasAriaLabel && !hasTitle) {
        this.addIssue({
          type: 'semantic',
          severity: 'serious',
          title: 'Button without accessible text',
          description: 'Buttons must have text content or aria-label.',
          element: this.getElementSelector(button),
          elementRef: button,
          recommendation: "Add text content or aria-label to describe the button's action.",
          fixable: false,
        });
      }
    });
  }

  // Helper: Add an issue to the list
  addIssue(issue) {
    issue.originalIndex = this.issues.length;
    this.issues.push(issue);
  }

  // Helper: Get a CSS selector for an element
  getElementSelector(element) {
    if (element.id) return `#${element.id}`;
    if (element.className) {
      const classes = Array.from(element.classList).slice(0, 2).join('.');
      return `${element.tagName.toLowerCase()}.${classes}`;
    }
    return element.tagName.toLowerCase();
  }

  // Helper: Get background color (traverse up if transparent)
  getBackgroundColor(element) {
    let current = element;
    while (current && current !== document.body) {
      const bg = window.getComputedStyle(current).backgroundColor;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
        return bg;
      }
      current = current.parentElement;
    }
    return 'rgb(255, 255, 255)'; // Default to white
  }

  // Helper: Calculate contrast ratio between two colors
  getContrastRatio(color1, color2) {
    const lum1 = this.getLuminance(color1);
    const lum2 = this.getLuminance(color2);
    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  // Helper: Get relative luminance of a color
  getLuminance(color) {
    const rgb = this.parseColor(color);
    const [r, g, b] = rgb.map(val => {
      val = val / 255;
      return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  // Helper: Parse color string to RGB array
  parseColor(color) {
    const match =
      color.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/) ||
      color.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*[\d.]+\)$/);
    if (match) {
      return [parseInt(match[1]), parseInt(match[2]), parseInt(match[3])];
    }
    return [0, 0, 0];
  }

  // Highlight an element on the page
  highlightElement(index) {
    this.clearHighlights();
    const issue = this.issues[index];
    if (issue && issue.elementRef) {
      const element = issue.elementRef;
      const highlight = document.createElement('div');
      highlight.className = 'a11y-highlight';
      highlight.style.cssText = `
        position: absolute;
        border: 3px solid #ff0000;
        background: rgba(255, 0, 0, 0.1);
        pointer-events: none;
        z-index: 10000;
        border-radius: 4px;
      `;

      const rect = element.getBoundingClientRect();
      highlight.style.top = `${rect.top + window.scrollY}px`;
      highlight.style.left = `${rect.left + window.scrollX}px`;
      highlight.style.width = `${rect.width}px`;
      highlight.style.height = `${rect.height}px`;

      document.body.appendChild(highlight);
      this.highlightedElements.push(highlight);

      // Scroll element into view
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Remove highlight after 3 seconds
      setTimeout(() => this.clearHighlights(), 3000);
    }
  }

  // Clear all highlights
  clearHighlights() {
    this.highlightedElements.forEach(el => el.remove());
    this.highlightedElements = [];
  }

  // Fix an issue if possible
  fixIssue(index) {
    const issue = this.issues[index];
    if (issue && issue.fixable && issue.fix) {
      try {
        issue.fix();
        return true;
      } catch (error) {
        console.error('Error fixing issue:', error);
        return false;
      }
    }
    return false;
  }
}

// Initialize checker
const checker = new AccessibilityChecker();

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'scan') {
    const issues = checker.scan();
    sendResponse({ issues: issues });
  } else if (request.action === 'highlight') {
    checker.highlightElement(request.index);
    sendResponse({ success: true });
  } else if (request.action === 'fix') {
    const success = checker.fixIssue(request.index);
    sendResponse({ success: success });
  }
  return true;
});

// Auto-scan on page load (optional)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('Accessibility Checker ready');
  });
} else {
  console.log('Accessibility Checker ready');
}
