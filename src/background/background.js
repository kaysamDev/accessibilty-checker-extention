// Background service worker for the extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('Accessibility Checker extension installed');
});

// Listen for messages from popup or content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'scanComplete') {
    // Handle scan completion if needed
    console.log('Scan completed:', request.data);
  }
  return true;
});
