import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import OnboardingModal from './components/OnboardingModal';
import Home from './pages/Home';
import Practice from './pages/Practice';
import Techniques from './pages/Techniques';
import Dashboard from './pages/Dashboard';
import Learn from './pages/Learn';
import Safety from './pages/Safety';
import Settings from './pages/Settings';
import './index.css';
import FormPage from './pages/form';
import SandTimerPage from './sand-timer/SandTimerPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <OnboardingModal />
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/practice/:techniqueId" element={<Practice />} />
              <Route path="/techniques" element={<Techniques />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/safety" element={<Safety />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/form" element={<FormPage />} />
              <Route path="/sand-timer" element={<SandTimerPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
