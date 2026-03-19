import { NavLink } from 'react-router-dom';
import { Home, BookOpen, BarChart3, Settings, Wind, Library, Shield, Hourglass } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-brand">
        <Wind size={24} />
        <span>BreathFlow</span>
      </div>

      <div className="navbar-links">
        <NavLink to="/" end aria-label="Home">
          <Home size={18} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/techniques" aria-label="Techniques">
          <Library size={18} />
          <span>Techniques</span>
        </NavLink>
        <NavLink to="/dashboard" aria-label="Dashboard">
          <BarChart3 size={18} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/learn" aria-label="Learn">
          <BookOpen size={18} />
          <span>Learn</span>
        </NavLink>
        <NavLink to="/safety" aria-label="Safety">
          <Shield size={18} />
          <span>Safety</span>
        </NavLink>
        <NavLink to="/sand-timer" aria-label="Sand Timer">
          <Hourglass size={18} />
          <span>Sand Timer</span>
        </NavLink>
        <NavLink to="/settings" aria-label="Settings">
          <Settings size={18} />
          <span>Settings</span>
        </NavLink>
      </div>

      {/* Mobile bottom bar */}
      <div className="navbar-mobile">
        <NavLink to="/" end aria-label="Home"><Home size={20} /></NavLink>
        <NavLink to="/techniques" aria-label="Techniques"><Library size={20} /></NavLink>
        <NavLink to="/dashboard" aria-label="Dashboard"><BarChart3 size={20} /></NavLink>
        <NavLink to="/learn" aria-label="Learn"><BookOpen size={20} /></NavLink>
        <NavLink to="/sand-timer" aria-label="Sand Timer"><Hourglass size={20} /></NavLink>
        <NavLink to="/settings" aria-label="Settings"><Settings size={20} /></NavLink>
      </div>
    </nav>
  );
}
