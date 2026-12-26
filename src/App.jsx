import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage/LandingPage';
import Homepage from './pages/Homepage/Homepage';
import LoadingScreen from './pages/LoadingScreen/LoadingScreen';
import PauseMenu from '@/components/ui/PauseMenu';
import { installClickSfx } from '@/audio/clickSfx';
import { preloadAssets } from '@/utils/preloadAssets';

const PageTitleUpdater = () => {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    const baseTitle = "Shaunak Karve | ";

    switch (path) {
      case "/":
        document.title = baseTitle + "Portfolio";
        break;
      case "/homepage":
        document.title = baseTitle + "Homepage";
        break;
      case "/projects":
        document.title = baseTitle + "Projects";
        break;
      case "/skills":
        document.title = baseTitle + "Skills";
        break;
      default:
        document.title = "Shaun's Portfolio";
    }
  }, [location]);

  return null;
};

function App() {
  const [isLoading, setIsLoading] = useState(window.location.pathname === '/');

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  // Every click sound on the site is played from here (see audio/clickSfx.js)
  useEffect(() => installClickSfx(), []);
  useEffect(() => { preloadAssets(); }, []);

  return (
    <>
      {isLoading && <LoadingScreen onFinished={handleLoadComplete} />}
      <Router>
        <PageTitleUpdater />
        {!isLoading && <PauseMenu />}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/homepage" element={<Homepage />} />
          <Route path="/projects" element={<Homepage initialPanel="projects" />} />
          <Route path="/skills" element={<Homepage initialPanel="skills" />} />
          <Route path="*" element={<Navigate to="/homepage" replace />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
