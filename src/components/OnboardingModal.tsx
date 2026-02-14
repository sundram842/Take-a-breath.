import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { safetyContent } from '../data/science';
import { Wind, Shield, Heart, ArrowRight, Check } from 'lucide-react';

const steps = [
  {
    icon: <Wind size={40} />,
    title: 'Welcome to BreathFlow',
    body: 'A calm, evidence-based breathing practice app designed to help you reduce stress, improve focus, and sleep better.',
    detail: 'All techniques are grounded in scientific research and traditional pranayama.',
  },
  {
    icon: <Shield size={40} />,
    title: 'Your Safety Matters',
    body: safetyContent.disclaimer,
    detail: 'If you have any heart conditions, respiratory issues, are pregnant, or experience panic disorder, please review our Safety page before starting.',
  },
  {
    icon: <Heart size={40} />,
    title: 'Start Gently',
    body: 'Beginner mode is on by default. We recommend starting with Diaphragmatic Breathing for 5 minutes.',
    detail: 'There is no rush. Consistency matters more than intensity. Even 5 minutes a day makes a measurable difference.',
  },
];

export default function OnboardingModal() {
  const { settings, updateSettings } = useApp();
  const [step, setStep] = useState(0);

  if (settings.onboardingComplete) return null;

  const current = steps[step];
  const isLast = step === steps.length - 1;

  const handleNext = () => {
    if (isLast) {
      updateSettings({ ...settings, onboardingComplete: true });
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Welcome to BreathFlow">
      <div className="onboarding-modal">
        <div className="onboarding-progress">
          {steps.map((_, i) => (
            <div key={i} className={`onboarding-dot ${i <= step ? 'active' : ''}`} />
          ))}
        </div>

        <div className="onboarding-icon">{current.icon}</div>
        <h2>{current.title}</h2>
        <p className="onboarding-body">{current.body}</p>
        <p className="onboarding-detail">{current.detail}</p>

        <button className="onboarding-btn" onClick={handleNext} aria-label={isLast ? 'Get started' : 'Next step'}>
          {isLast ? (
            <>
              <Check size={18} />
              <span>I Understand — Let's Begin</span>
            </>
          ) : (
            <>
              <span>Continue</span>
              <ArrowRight size={18} />
            </>
          )}
        </button>

        {!isLast && (
          <button
            className="onboarding-skip"
            onClick={() => updateSettings({ ...settings, onboardingComplete: true })}
          >
            Skip introduction
          </button>
        )}
      </div>
    </div>
  );
}
