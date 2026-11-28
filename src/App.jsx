import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import WelcomeScreen from './components/WelcomeScreen';
import Camera from './components/Camera';
import Result from './components/Result';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('photobooth-theme') || 'classic');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('photobooth-theme', theme);
  }, [theme]);

  const isSummitTheme = theme === 'summit';

  return (
    <Router>
      <div className={`App theme-${theme}`}>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(isSummitTheme ? 'classic' : 'summit')}
          aria-pressed={isSummitTheme}
          aria-label={`Switch to ${isSummitTheme ? 'classic' : 'IT Summit'} theme`}
        >
          <span className="theme-toggle-track" aria-hidden="true">
            <span className="theme-toggle-thumb" />
          </span>
          <span>{isSummitTheme ? 'IT Summit' : 'AWS'}</span>
        </button>
        <div className="app-cloud-layer" aria-hidden="true">
          <img src="/awscc/cloud.png" alt="" className="cloud cloud-1" />
          <img src="/awscc/cloud.png" alt="" className="cloud cloud-2" />
          <img src="/awscc/cloud.png" alt="" className="cloud cloud-3" />
          <img src="/awscc/cloud.png" alt="" className="cloud cloud-4" />
          <img src="/awscc/cloud.png" alt="" className="cloud cloud-5" />
          <img src="/awscc/cloud.png" alt="" className="cloud cloud-6" />
          <img src="/awscc/cloud.png" alt="" className="cloud cloud-7" />
          <img src="/awscc/cloud.png" alt="" className="cloud cloud-8" />
        </div>
        <div className="app-content">
          <Routes>
            <Route path="/" element={<WelcomeScreen theme={theme} />} />
            <Route path="/camera" element={<Camera theme={theme} />} />
            <Route path="/result" element={<Result theme={theme} />} />
          </Routes>
          <ToastContainer />
        </div>
      </div>
    </Router>
  );
}

export default App;
