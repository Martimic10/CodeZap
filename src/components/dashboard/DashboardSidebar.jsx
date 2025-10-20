import { motion } from 'framer-motion';

const DashboardSidebar = ({ darkMode, user, onNewSnippet, selectedTag, setSelectedTag, currentView, setCurrentView, onUpgradeClick }) => {
  const aiTags = [
    { name: 'React', count: 12, color: 'bg-blue-500' },
    { name: 'Python', count: 8, color: 'bg-yellow-500' },
    { name: 'JavaScript', count: 15, color: 'bg-yellow-400' },
    { name: 'API', count: 6, color: 'bg-green-500' },
    { name: 'CSS', count: 4, color: 'bg-purple-500' },
  ];

  const projects = [
    { name: 'E-commerce App', snippets: 18 },
    { name: 'Portfolio Site', snippets: 7 },
    { name: 'Mobile App', snippets: 12 },
  ];

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      exit={{ x: -300 }}
      transition={{ duration: 0.3 }}
      className={`fixed left-0 top-16 bottom-0 w-64 ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      } border-r overflow-y-auto z-30 pb-4`}
    >
      <div className="p-4 space-y-6">
        {/* New Snippet Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNewSnippet}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-neon-green text-dark-bg font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-green/30 transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Snippet
        </motion.button>

        {/* Navigation */}
        <div>
          <h3 className={`text-xs font-semibold uppercase tracking-wide mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Library
          </h3>
          <nav className="space-y-1">
            <button
              onClick={() => {
                setCurrentView('all');
                setSelectedTag(null);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                currentView === 'all'
                  ? darkMode
                    ? 'text-white bg-gray-700'
                    : 'text-gray-900 bg-gray-100'
                  : darkMode
                  ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              All Snippets
              <span className={`ml-auto text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {user.snippetCount}
              </span>
            </button>

            <button
              onClick={() => {
                setCurrentView('favorites');
                setSelectedTag(null);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                currentView === 'favorites'
                  ? darkMode
                    ? 'text-white bg-gray-700'
                    : 'text-gray-900 bg-gray-100'
                  : darkMode
                  ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              Favorites
            </button>

            <button
              onClick={() => {
                setCurrentView('recent');
                setSelectedTag(null);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                currentView === 'recent'
                  ? darkMode
                    ? 'text-white bg-gray-700'
                    : 'text-gray-900 bg-gray-100'
                  : darkMode
                  ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Recent
            </button>
          </nav>
        </div>

        {/* AI Tags */}
        <div>
          <h3 className={`text-xs font-semibold uppercase tracking-wide mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            AI Tags
          </h3>
          <div className="space-y-1">
            {aiTags.map((tag) => (
              <button
                key={tag.name}
                onClick={() => setSelectedTag(selectedTag === tag.name ? null : tag.name)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  selectedTag === tag.name
                    ? 'bg-neon-green/20 text-neon-green border border-neon-green/30'
                    : darkMode
                    ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${tag.color}`} />
                <span className="flex-1 text-left text-sm">{tag.name}</span>
                <span className={`text-xs ${selectedTag === tag.name ? 'text-neon-green' : darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {tag.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Projects/Folders */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className={`text-xs font-semibold uppercase tracking-wide ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Projects
            </h3>
            <button className={`text-xs ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
          <div className="space-y-1">
            {projects.map((project) => (
              <a
                key={project.name}
                href={`#project-${project.name}`}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  darkMode
                    ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                <span className="flex-1 text-sm truncate">{project.name}</span>
                <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {project.snippets}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Shared Snippets (Premium) */}
        <div>
          <h3 className={`text-xs font-semibold uppercase tracking-wide mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Team
          </h3>
          {user.isPremium ? (
            <a
              href="#shared"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Shared Snippets
            </a>
          ) : (
            <div className={`px-3 py-2 rounded-lg border-2 border-dashed ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}>
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Premium Only
                </span>
              </div>
              <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'} mb-2`}>
                Share snippets with your team
              </p>
              <button onClick={onUpgradeClick} className="text-xs text-neon-green hover:underline">
                Upgrade Now
              </button>
            </div>
          )}
        </div>

        {/* Upgrade to Premium */}
        {!user.isPremium && (
          <div className="pt-4 border-t border-gray-700">
            <motion.button
              onClick={onUpgradeClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-4 py-3 bg-gradient-to-r from-neon-green to-emerald-500 text-dark-bg font-bold rounded-lg hover:shadow-lg hover:shadow-neon-green/50 transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Upgrade to Premium - $29
            </motion.button>
            <p className={`text-center text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
              {user.snippetCount}/{user.snippetLimit} snippets used
            </p>
          </div>
        )}
      </div>
    </motion.aside>
  );
};

export default DashboardSidebar;
