import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Detector } from './components/Detector';
import { LiveCallAnalyzer } from './components/LiveCallAnalyzer';
import { Generator } from './components/Generator';
import { EducationalSection } from './components/EducationalSection';
import { Footer } from './components/Footer';
import { WarningModal } from './components/WarningModal';
import { HistorySection } from './components/HistorySection';
import { AboutPage } from './components/AboutPage';
import { TeamPage } from './components/TeamPage';
import { PartnersPage } from './components/PartnersPage';
import { ReportPage } from './components/ReportPage';
import { AdminDashboard } from './components/AdminDashboard';
import { LanguageProvider } from './contexts/LanguageContext';

function AppContent() {
  const [activeTab, setActiveTab] = useState('home');
  const [showWarning, setShowWarning] = useState(false);
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    // Check if the user has seen the warning before
    const hasSeenWarning = localStorage.getItem('hasSeenDeepfakeWarning');
    if (!hasSeenWarning) {
        setShowWarning(true);
    }
  }, []);

  const handleCloseWarning = () => {
      setShowWarning(false);
      localStorage.setItem('hasSeenDeepfakeWarning', 'true');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  if (activeTab === 'admin') {
      if (user !== 'admin') {
          setActiveTab('home');
          return null;
      }
      return (
          <div className="min-h-screen bg-slate-50 flex flex-col relative">
              <Navbar activeTab={activeTab} setActiveTab={setActiveTab} user={user} setUser={setUser} />
              <main className="flex-grow">
                  <AdminDashboard />
              </main>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative">
      {showWarning && <WarningModal onClose={handleCloseWarning} />}

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} user={user} setUser={setUser} />
      
      <main className="flex-grow">
        {activeTab === 'home' && (
            <>
                <Hero onStart={() => setActiveTab('detect')} />
                <EducationalSection />
            </>
        )}
        
        {activeTab === 'detect' && <Detector />}
        
        {activeTab === 'live-detect' && <LiveCallAnalyzer />}

        {activeTab === 'generate' && <Generator />}

        {activeTab === 'history' && <HistorySection />}
        
        {activeTab === 'learn' && <EducationalSection />}

        {activeTab === 'about' && <AboutPage />}

        {activeTab === 'team' && <TeamPage />}

        {activeTab === 'partners' && <PartnersPage />}

        {activeTab === 'report' && <ReportPage />}
      </main>

      <Footer onNavigate={setActiveTab} />
    </div>
  );
}

function App() {
    return (
        <LanguageProvider>
            <AppContent />
        </LanguageProvider>
    );
}

export default App;
