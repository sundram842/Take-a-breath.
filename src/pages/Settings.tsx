import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { breathingTechniques } from '../data/techniques';
import { resetSettings, clearSessions } from '../utils/storage';
import { Save, RotateCcw, Trash2, Volume2, VolumeX, Sun, Moon, ShieldCheck, ShieldOff } from 'lucide-react';

export default function Settings() {
  const { settings, updateSettings } = useApp();
  const [local, setLocal] = useState(settings);
  const [saved, setSaved] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const handlePhaseChange = (techId: string, phaseIndex: number, value: number) => {
    setLocal((prev) => {
      const updated = { ...prev };
      updated.techniques = { ...updated.techniques };
      updated.techniques[techId] = updated.techniques[techId].map((p, i) =>
        i === phaseIndex ? { ...p, duration: value } : p
      );
      return updated;
    });
    setSaved(false);
  };

  const handleSave = () => {
    updateSettings(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    const defaults = resetSettings();
    setLocal(defaults);
    updateSettings(defaults);
  };

  const handleClearData = () => {
    if (!confirmClear) { setConfirmClear(true); return; }
    clearSessions();
    setConfirmClear(false);
    window.location.reload();
  };

  return (
    <div className="settings-page">
      <h1>Settings</h1>

      {/* General */}
      <div className="settings-section">
        <h2>General</h2>
        <div className="settings-group">
          <div className="setting-item">
            <div className="setting-label">
              <span>Default Session Duration</span>
              <span className="setting-hint">How long each practice session lasts</span>
            </div>
            <select
              value={local.defaultDuration}
              onChange={(e) => { setLocal((p) => ({ ...p, defaultDuration: Number(e.target.value) })); setSaved(false); }}
              aria-label="Default session duration"
            >
              {[5, 10, 15, 20, 30].map((m) => (
                <option key={m} value={m}>{m} minutes</option>
              ))}
            </select>
          </div>

          <div className="setting-item">
            <div className="setting-label">
              <span>Theme</span>
              <span className="setting-hint">Switch between light and dark mode</span>
            </div>
            <button
              className={`toggle-btn ${local.theme === 'dark' ? 'active' : ''}`}
              onClick={() => {
                const newTheme = local.theme === 'dark' ? 'light' : 'dark';
                setLocal((p) => ({ ...p, theme: newTheme }));
                updateSettings({ ...local, theme: newTheme });
              }}
              aria-label={`Switch to ${local.theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {local.theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
              <span>{local.theme === 'dark' ? 'Dark' : 'Light'}</span>
            </button>
          </div>

          <div className="setting-item">
            <div className="setting-label">
              <span>Sound Effects</span>
              <span className="setting-hint">Phase transition sounds</span>
            </div>
            <button
              className={`toggle-btn ${local.soundEnabled ? 'active' : ''}`}
              onClick={() => {
                const newSound = !local.soundEnabled;
                setLocal((p) => ({ ...p, soundEnabled: newSound }));
                updateSettings({ ...local, soundEnabled: newSound });
              }}
              aria-label={`Turn sound ${local.soundEnabled ? 'off' : 'on'}`}
            >
              {local.soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>{local.soundEnabled ? 'On' : 'Off'}</span>
            </button>
          </div>

          <div className="setting-item">
            <div className="setting-label">
              <span>Beginner Mode</span>
              <span className="setting-hint">Hides advanced techniques and simplifies the experience</span>
            </div>
            <button
              className={`toggle-btn ${local.beginnerMode ? 'active' : ''}`}
              onClick={() => {
                const newBeginner = !local.beginnerMode;
                setLocal((p) => ({ ...p, beginnerMode: newBeginner }));
                updateSettings({ ...local, beginnerMode: newBeginner });
              }}
              aria-label={`Turn beginner mode ${local.beginnerMode ? 'off' : 'on'}`}
            >
              {local.beginnerMode ? <ShieldCheck size={14} /> : <ShieldOff size={14} />}
              <span>{local.beginnerMode ? 'On' : 'Off'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Breathing Timings */}
      <div className="settings-section">
        <h2>Breathing Timings</h2>
        <p className="section-description">
          Customize the duration (in seconds) for each phase. Changes apply to your practice sessions.
        </p>
        <div className="techniques-settings">
          {breathingTechniques.map((tech) => (
            <div key={tech.id} className="technique-setting-card">
              <div className="technique-setting-header">
                <span className="technique-icon">{tech.icon}</span>
                <h3>{tech.name}</h3>
              </div>
              <div className="phase-settings">
                {(local.techniques[tech.id] ?? tech.phases).map((phase, i) => (
                  <div key={i} className="phase-setting">
                    <label>{phase.label}</label>
                    <div className="phase-input-group">
                      <input
                        type="range" min={1} max={15} step={1}
                        value={phase.duration}
                        onChange={(e) => handlePhaseChange(tech.id, i, Number(e.target.value))}
                        aria-label={`${phase.label} duration`}
                      />
                      <span className="phase-value">{phase.duration}s</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data management */}
      <div className="settings-section">
        <h2>Data</h2>
        <div className="settings-group">
          <div className="setting-item danger-zone">
            <div className="setting-label">
              <span>Clear All Practice Data</span>
              <span className="setting-hint">Permanently delete all session history</span>
            </div>
            <button
              className={`danger-btn ${confirmClear ? 'confirming' : ''}`}
              onClick={handleClearData}
              aria-label="Clear all data"
            >
              <Trash2 size={14} />
              <span>{confirmClear ? 'Confirm Delete' : 'Clear Data'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="settings-actions">
        <button className="btn-secondary" onClick={handleReset} aria-label="Reset to defaults">
          <RotateCcw size={14} />
          <span>Reset Defaults</span>
        </button>
        <button className="btn-primary" onClick={handleSave} aria-label="Save settings">
          <Save size={14} />
          <span>{saved ? 'Saved!' : 'Save Changes'}</span>
        </button>
      </div>
    </div>
  );
}
