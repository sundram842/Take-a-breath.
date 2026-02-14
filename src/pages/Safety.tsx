import { safetyContent } from '../data/science';
import { Shield, AlertTriangle, Heart, Lightbulb } from 'lucide-react';

export default function Safety() {
  return (
    <div className="safety-page">
      <h1><Shield size={24} /> Safety & Disclaimer</h1>

      <div className="disclaimer-box" role="alert">
        <p>{safetyContent.disclaimer}</p>
      </div>

      <section className="safety-section">
        <h2><Heart size={18} /> General Safety Guidelines</h2>
        <ul className="safety-guidelines">
          {safetyContent.generalSafety.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="safety-section">
        <h2><AlertTriangle size={18} /> Specific Conditions</h2>
        <p className="section-intro">
          If any of the following apply to you, please read the corresponding advice carefully.
        </p>
        <div className="conditions-grid">
          {safetyContent.conditions.map((item, i) => (
            <div key={i} className="condition-card">
              <h3>{item.condition}</h3>
              <p>{item.advice}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="safety-section">
        <h2><Lightbulb size={18} /> Tips for Beginners</h2>
        <ol className="beginner-tips">
          {safetyContent.beginnerTips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ol>
      </section>

      <div className="emergency-note">
        <strong>If you experience chest pain, difficulty breathing, or any concerning symptoms during practice, stop immediately and seek medical attention.</strong>
      </div>
    </div>
  );
}
