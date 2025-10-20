import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import DashboardTopBar from '../components/dashboard/DashboardTopBar';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import SnippetList from '../components/dashboard/SnippetList';
import NewSnippetModal from '../components/dashboard/NewSnippetModal';
import UpgradeModal from '../components/dashboard/UpgradeModal';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showNewSnippetModal, setShowNewSnippetModal] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState(null);
  const [currentView, setCurrentView] = useState('all'); // 'all', 'favorites', 'recent'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Mock user data - would come from Better Auth
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    isPremium: false,
    snippetCount: 45,
    snippetLimit: 50,
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Top Bar */}
      <DashboardTopBar
        user={user}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex pt-16">
        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <DashboardSidebar
              darkMode={darkMode}
              user={user}
              onNewSnippet={() => setShowNewSnippetModal(true)}
              selectedTag={selectedTag}
              setSelectedTag={setSelectedTag}
              currentView={currentView}
              setCurrentView={setCurrentView}
              onUpgradeClick={() => setShowUpgradeModal(true)}
            />
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main
          className={`flex-1 transition-all duration-300 ${
            sidebarOpen ? 'ml-0 md:ml-64' : 'ml-0'
          }`}
        >
          <SnippetList
            darkMode={darkMode}
            user={user}
            searchQuery={searchQuery}
            selectedTag={selectedTag}
            currentView={currentView}
            viewMode={viewMode}
            setViewMode={setViewMode}
            onNewSnippet={() => setShowNewSnippetModal(true)}
          />
        </main>
      </div>

      {/* New Snippet Modal */}
      {showNewSnippetModal && (
        <NewSnippetModal
          darkMode={darkMode}
          user={user}
          onClose={() => setShowNewSnippetModal(false)}
        />
      )}

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <UpgradeModal
          darkMode={darkMode}
          onClose={() => setShowUpgradeModal(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
