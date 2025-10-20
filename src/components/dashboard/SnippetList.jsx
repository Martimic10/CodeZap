import { motion } from 'framer-motion';
import { useState } from 'react';

const SnippetCard = ({ snippet, darkMode }) => {
  const [showActions, setShowActions] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
      className={`relative p-4 rounded-lg border transition-all ${
        darkMode
          ? 'bg-gray-800 border-gray-700 hover:border-neon-green/50'
          : 'bg-white border-gray-200 hover:border-neon-green/50 shadow-sm'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {snippet.title}
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            {snippet.tags.map((tag) => (
              <span
                key={tag}
                className={`px-2 py-0.5 text-xs rounded-full ${
                  darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
                }`}
              >
                {tag}
              </span>
            ))}
            {snippet.isPrivate && (
              <span className="px-2 py-0.5 text-xs rounded-full bg-purple-900/50 text-purple-300 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Private
              </span>
            )}
          </div>
        </div>

        {/* Language badge */}
        <div className={`px-2 py-1 rounded text-xs font-mono ${
          darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
        }`}>
          {snippet.language}
        </div>
      </div>

      {/* Code Preview */}
      <div className={`rounded-lg p-3 font-mono text-sm overflow-x-auto mb-3 ${
        darkMode ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
        <pre className={darkMode ? 'text-gray-300' : 'text-gray-800'}>
          <code>{snippet.preview}</code>
        </pre>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs">
        <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
          Updated {snippet.updatedAt}
        </span>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: showActions ? 1 : 0 }}
          className="flex items-center gap-2"
        >
          <button
            className={`p-1.5 rounded hover:bg-gray-700 transition-colors ${
              darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
            title="Edit"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            className={`p-1.5 rounded hover:bg-gray-700 transition-colors ${
              darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
            title="Copy"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button
            className={`p-1.5 rounded hover:bg-gray-700 transition-colors ${
              darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            }`}
            title="Share"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
          <button
            className="p-1.5 rounded hover:bg-red-900/20 text-red-400 hover:text-red-300 transition-colors"
            title="Delete"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

const SnippetList = ({ darkMode, user, searchQuery, selectedTag, currentView, viewMode, setViewMode, onNewSnippet }) => {
  // Mock snippet data
  const allSnippets = [
    {
      id: 1,
      title: 'React useEffect Hook',
      language: 'JavaScript',
      tags: ['React', 'Hooks'],
      preview: `useEffect(() => {\n  // Component mounted\n  return () => {\n    // Cleanup\n  };\n}, []);`,
      updatedAt: '2 hours ago',
      isPrivate: false,
      isFavorite: true,
    },
    {
      id: 2,
      title: 'Python List Comprehension',
      language: 'Python',
      tags: ['Python', 'Arrays'],
      preview: `squares = [x**2 for x in range(10)]\nprint(squares)\n# [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]`,
      updatedAt: '1 day ago',
      isPrivate: true,
      isFavorite: false,
    },
    {
      id: 3,
      title: 'Fetch API Example',
      language: 'JavaScript',
      tags: ['JavaScript', 'API'],
      preview: `fetch('https://api.example.com/data')\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err));`,
      updatedAt: '3 days ago',
      isPrivate: false,
      isFavorite: true,
    },
    {
      id: 4,
      title: 'CSS Flexbox Layout',
      language: 'CSS',
      tags: ['CSS', 'Layout'],
      preview: `.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n}`,
      updatedAt: '5 days ago',
      isPrivate: false,
      isFavorite: false,
    },
  ];

  // Filter based on current view
  let snippets = allSnippets;
  if (currentView === 'favorites') {
    snippets = allSnippets.filter(s => s.isFavorite);
  } else if (currentView === 'recent') {
    // Show most recent (already sorted by updatedAt)
    snippets = [...allSnippets].slice(0, 3);
  }

  const filteredSnippets = snippets.filter((snippet) => {
    const matchesSearch = searchQuery
      ? snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        snippet.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;

    const matchesTag = selectedTag ? snippet.tags.includes(selectedTag) : true;

    return matchesSearch && matchesTag;
  });

  // Get view title
  const getViewTitle = () => {
    if (selectedTag) return `${selectedTag} Snippets`;
    if (currentView === 'favorites') return 'Favorite Snippets';
    if (currentView === 'recent') return 'Recent Snippets';
    return 'All Snippets';
  };

  return (
    <div className={`min-h-screen p-6 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {getViewTitle()}
              </h1>
              <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {currentView === 'favorites' && `${filteredSnippets.length} favorite snippets`}
                {currentView === 'recent' && `${filteredSnippets.length} recent snippets`}
                {currentView === 'all' && (
                  <>
                    {user.snippetCount} of {user.snippetLimit} snippets used
                    {!user.isPremium && ' • Upgrade for unlimited'}
                  </>
                )}
              </p>
            </div>

            {/* View Toggle */}
            <div className={`flex items-center gap-2 p-1 rounded-lg ${
              darkMode ? 'bg-gray-800' : 'bg-white border border-gray-200'
            }`}>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid'
                    ? darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                    : darkMode ? 'text-gray-400 hover:text-white hover:bg-gray-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                title="Grid view"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list'
                    ? darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-gray-900'
                    : darkMode ? 'text-gray-400 hover:text-white hover:bg-gray-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                title="List view"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          {!user.isPremium && (
            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-neon-green to-emerald-500 h-full transition-all"
                style={{ width: `${(user.snippetCount / user.snippetLimit) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Snippets Grid/List */}
        {filteredSnippets.length > 0 ? (
          <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 gap-4' : 'space-y-4'}>
            {filteredSnippets.map((snippet) => (
              <SnippetCard key={snippet.id} snippet={snippet} darkMode={darkMode} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className={`text-center py-20 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {currentView === 'favorites' ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              ) : currentView === 'recent' ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              )}
            </svg>
            <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {currentView === 'favorites' && !searchQuery && !selectedTag
                ? 'No favorites yet'
                : currentView === 'recent' && !searchQuery && !selectedTag
                ? 'No recent snippets'
                : searchQuery || selectedTag
                ? 'No snippets found'
                : 'No snippets yet'}
            </h3>
            <p className="mb-6">
              {currentView === 'favorites' && !searchQuery && !selectedTag
                ? 'Star snippets to add them to your favorites'
                : currentView === 'recent' && !searchQuery && !selectedTag
                ? 'Your recently viewed snippets will appear here'
                : searchQuery || selectedTag
                ? 'Try adjusting your search or filters'
                : 'Start building your code snippet library'}
            </p>
            {(currentView === 'all' || (!searchQuery && !selectedTag)) && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNewSnippet}
                className="px-6 py-3 bg-neon-green text-dark-bg font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-green/50 transition-all"
              >
                Create Your First Snippet
              </motion.button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SnippetList;
