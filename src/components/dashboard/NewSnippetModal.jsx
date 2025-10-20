import { motion } from 'framer-motion';
import { useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';

const NewSnippetModal = ({ darkMode, user, onClose }) => {
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [isPrivate, setIsPrivate] = useState(false);
  const [aiTags, setAiTags] = useState([]);

  // Simulate AI tagging
  const handleCodeChange = (value) => {
    setCode(value);

    // Simple AI tag simulation
    const tags = [];
    if (value.includes('useState') || value.includes('useEffect')) tags.push('React', 'Hooks');
    if (value.includes('async') || value.includes('await')) tags.push('Async');
    if (value.includes('fetch') || value.includes('axios')) tags.push('API');
    if (value.includes('map') || value.includes('filter')) tags.push('Arrays');

    setAiTags([...new Set(tags)]);
  };

  const languageExtensions = {
    javascript: javascript(),
    python: python(),
  };

  const handleSave = () => {
    console.log('Saving snippet:', { title, code, language, isPrivate, aiTags });
    // Save logic here
    alert('Snippet saved successfully!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className={`relative w-full max-w-4xl max-h-[90vh] overflow-auto rounded-2xl ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        } shadow-2xl`}
      >
        {/* Header */}
        <div className={`sticky top-0 z-10 px-6 py-4 border-b ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <div className="flex items-center justify-between">
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              New Code Snippet
            </h2>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., React useEffect Hook"
              className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-neon-green ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
            />
          </div>

          {/* Language Selector */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-neon-green ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="typescript">TypeScript</option>
              <option value="html">HTML</option>
              <option value="css">CSS</option>
              <option value="java">Java</option>
              <option value="go">Go</option>
              <option value="rust">Rust</option>
            </select>
          </div>

          {/* Code Editor */}
          <div>
            <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Code
            </label>
            <div className="border rounded-lg overflow-hidden">
              <CodeMirror
                value={code}
                height="300px"
                theme={darkMode ? oneDark : 'light'}
                extensions={[languageExtensions[language] || javascript()]}
                onChange={handleCodeChange}
                className="text-sm"
              />
            </div>
          </div>

          {/* AI-Generated Tags */}
          {aiTags.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-neon-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <label className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  AI-Generated Tags
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {aiTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-neon-green/20 text-neon-green rounded-full text-sm border border-neon-green/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Private Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <label className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Private Snippet
                {!user.isPremium && (
                  <span className="ml-2 px-2 py-0.5 bg-purple-900/30 text-purple-400 text-xs rounded border border-purple-500/30">
                    Premium
                  </span>
                )}
              </label>
              <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Only you can see this snippet
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
                disabled={!user.isPremium}
                className="sr-only peer"
              />
              <div className={`w-11 h-6 rounded-full peer ${
                user.isPremium
                  ? 'peer-checked:bg-neon-green bg-gray-600'
                  : 'bg-gray-600 opacity-50 cursor-not-allowed'
              } peer-focus:ring-2 peer-focus:ring-neon-green transition-all`}>
                <div className={`absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full transition-all ${
                  isPrivate ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </div>
            </label>
          </div>

          {!user.isPremium && isPrivate && (
            <div className={`p-4 rounded-lg border ${
              darkMode ? 'bg-purple-900/20 border-purple-500/30' : 'bg-purple-50 border-purple-200'
            }`}>
              <p className={`text-sm ${darkMode ? 'text-purple-300' : 'text-purple-900'}`}>
                Private snippets are a Premium feature. Upgrade to unlock private sharing and unlimited snippets.
              </p>
              <button className="mt-2 text-sm text-neon-green hover:underline font-semibold">
                Upgrade to Premium - $29
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`sticky bottom-0 px-6 py-4 border-t flex items-center justify-end gap-3 ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <button
            onClick={onClose}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              darkMode
                ? 'bg-gray-700 text-white hover:bg-gray-600'
                : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
            }`}
          >
            Cancel
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            disabled={!title || !code}
            className="px-6 py-2 bg-neon-green text-dark-bg font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-green/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save Snippet
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default NewSnippetModal;
