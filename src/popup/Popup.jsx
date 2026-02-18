import React, { useState, useEffect } from 'react';

const Popup = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const scanPage = async () => {
    setLoading(true);
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      chrome.tabs.sendMessage(tab.id, { action: 'scan' }, response => {
        if (response && response.issues) {
          setIssues(response.issues);
        }
        setLoading(false);
      });
    } catch (error) {
      console.error('Error scanning page:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    scanPage();
  }, []);

  const getSeverityColor = severity => {
    switch (severity) {
      case 'critical':
        return 'bg-gradient-to-br from-red-50 to-red-100 text-red-900 border-red-300 shadow-sm';
      case 'serious':
        return 'bg-gradient-to-br from-orange-50 to-orange-100 text-orange-900 border-orange-300 shadow-sm';
      case 'moderate':
        return 'bg-gradient-to-br from-yellow-50 to-yellow-100 text-yellow-900 border-yellow-300 shadow-sm';
      default:
        return 'bg-gradient-to-br from-blue-50 to-blue-100 text-blue-900 border-blue-300 shadow-sm';
    }
  };

  const filteredIssues =
    activeTab === 'all' ? issues : issues.filter(issue => issue.type === activeTab);

  const issueCount = {
    all: issues.length,
    images: issues.filter(i => i.type === 'images').length,
    contrast: issues.filter(i => i.type === 'contrast').length,
    keyboard: issues.filter(i => i.type === 'keyboard').length,
    semantic: issues.filter(i => i.type === 'semantic').length,
  };

  const highlightIssue = index => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'highlight',
        index: index,
      });
    });
  };

  const fixIssue = index => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
      chrome.tabs.sendMessage(
        tabs[0].id,
        {
          action: 'fix',
          index: index,
        },
        response => {
          if (response && response.success) {
            // Refresh issues after fix
            scanPage();
          }
        }
      );
    });
  };

  const openInWindow = () => {
    chrome.windows.create({
      url: chrome.runtime.getURL('popup.html'),
      type: 'popup',
      width: 450,
      height: 650,
      left: 100,
      top: 100
    });
  };

  return (
    <div className="w-[420px] h-[600px] bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white p-5 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              Accessibility Checker
            </h1>
            <p className="text-sm text-purple-100 mt-2 font-medium">Making the web accessible for everyone</p>
          </div>
          <button
            onClick={openInWindow}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            title="Open in draggable window"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white shadow-md border-b border-gray-200 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <p className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{issues.length}</p>
              <p className="text-sm text-gray-600 font-medium">Issues Found</p>
            </div>
          </div>
          <button
            onClick={scanPage}
            disabled={loading}
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:scale-100 flex items-center gap-2 transition-all duration-200 font-semibold shadow-md"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Scanning...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Rescan
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white shadow-sm border-b border-gray-200 px-4 sticky top-0 z-10">
        <div className="flex gap-1 overflow-x-auto scrollbar-hide">{[
            { key: 'all', label: 'All', icon: '🔍' },
            { key: 'images', label: 'Images', icon: '🖼️' },
            { key: 'contrast', label: 'Contrast', icon: '🎨' },
            { key: 'keyboard', label: 'Keyboard', icon: '⌨️' },
            { key: 'semantic', label: 'Semantic', icon: '📝' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3 text-sm font-semibold border-b-3 transition-all duration-200 whitespace-nowrap ${
                activeTab === tab.key
                  ? 'border-indigo-600 text-indigo-700 bg-indigo-50'
                  : 'border-transparent text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
              }`}
            >
              <span className="mr-1.5 text-base">{tab.icon}</span>
              {tab.label} <span className={`ml-1 px-1.5 py-0.5 rounded-full text-xs ${activeTab === tab.key ? 'bg-indigo-200' : 'bg-gray-200'}`}>({issueCount[tab.key]})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Issues List */}
      <div className="overflow-y-auto" style={{ height: 'calc(600px - 215px)' }}>
        {loading ? (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-50 to-white">
            <div className="text-center">
              <svg
                className="animate-spin h-12 w-12 text-indigo-600 mx-auto mb-4"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <p className="text-gray-700 font-semibold">Scanning page...</p>
              <p className="text-gray-500 text-sm mt-1">Analyzing accessibility</p>
            </div>
          </div>
        ) : filteredIssues.length === 0 ? (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-green-50 to-emerald-50">
            <div className="text-center p-8">
              <div className="p-4 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full w-20 h-20 mx-auto mb-4 shadow-lg flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-green-700 mb-2">Perfect! 🎉</h3>
              <p className="text-green-600 font-medium">No accessibility issues found</p>
              <p className="text-gray-500 text-sm mt-2">This page follows best practices!</p>
            </div>
          </div>
        ) : (
          <div className="p-4 space-y-3 bg-gray-50">
            {filteredIssues.map((issue, index) => (
              <div
                key={index}
                className={`border-2 rounded-xl p-4 ${getSeverityColor(issue.severity)} hover:shadow-xl transition-all duration-200 hover:scale-[1.02]`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-lg bg-white shadow-sm">
                        {issue.severity}
                      </span>
                      <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-white/70">{issue.type}</span>
                    </div>
                    <h3 className="font-bold text-sm leading-tight">{issue.title}</h3>
                  </div>
                </div>

                <p className="text-sm mb-3 leading-relaxed">{issue.description}</p>

                {issue.element && (
                  <div className="bg-white/70 backdrop-blur-sm rounded-lg p-3 mb-3 border border-gray-200 shadow-sm">
                    <p className="text-xs font-mono break-all text-gray-700">{issue.element}</p>
                  </div>
                )}

                {issue.recommendation && (
                  <div className="mb-3 bg-white/50 rounded-lg p-3 border-l-4 border-indigo-400">
                    <p className="text-xs font-bold mb-1.5 text-indigo-900 flex items-center gap-1">
                      <span>💡</span> Recommendation
                    </p>
                    <p className="text-xs leading-relaxed text-gray-700">{issue.recommendation}</p>
                  </div>
                )}

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => highlightIssue(issue.originalIndex)}
                    className="flex-1 px-4 py-2 bg-white text-sm font-semibold rounded-lg hover:bg-gray-50 hover:shadow-md transition-all duration-200 border border-gray-200 flex items-center justify-center gap-1.5"
                  >
                    <span>📍</span> Highlight
                  </button>
                  {issue.fixable && (
                    <button
                      onClick={() => fixIssue(issue.originalIndex)}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center justify-center gap-1.5"
                    >
                      <span>🔧</span> Quick Fix
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Popup;
