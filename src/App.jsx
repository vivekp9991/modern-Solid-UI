import { createSignal, onMount } from 'solid-js';
import { Routes, Route } from '@solidjs/router';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Dashboard/Dashboard';
import Portfolio from './components/Portfolio/Portfolio';
import Watchlist from './components/Watchlist/Watchlist';
import AnalysisPage from './components/Analysis/AnalysisPage';
import ReportsPage from './components/Reports/ReportsPage';
import SettingsPage from './components/Settings/SettingsPage';
import { initTheme } from './utils/theme';
import { portfolioStore } from './data/portfolioStore';

function App() {
  const [currentPage, setCurrentPage] = createSignal('dashboard');

  onMount(() => {
    initTheme();
    // Initialize portfolio data
    portfolioStore.init();
  });

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Close mobile sidebar if open
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    if (window.innerWidth <= 1024 && sidebar?.classList.contains('mobile-open')) {
      sidebar.classList.remove('mobile-open');
      overlay?.classList.remove('active');
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={handlePageChange}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/analysis" element={<AnalysisPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Layout>
  );
}

export default App;