import type { ScienceTopic } from '../types';

export const scienceTopics: ScienceTopic[] = [
  {
    id: 'vagus-nerve',
    title: 'The Vagus Nerve',
    icon: '🧠',
    summary: 'Your body\'s built-in calming system',
    content: [
      'The vagus nerve is the longest cranial nerve, running from the brainstem to the abdomen. It is the primary channel of the parasympathetic nervous system — your body\'s "rest and digest" mode.',
      'When you breathe slowly and deeply, especially with extended exhales, you stimulate the vagus nerve. This sends signals to your brain to slow your heart rate, lower blood pressure, and reduce cortisol.',
      'This is why slow breathing makes you feel calm almost immediately — it\'s not just psychological, it\'s a direct physiological response.',
      'Regular breathwork practice strengthens vagal tone over time, meaning your body becomes better at returning to calm after stress.',
    ],
    source: 'Gerritsen & Band, 2018 — Frontiers in Human Neuroscience',
  },
  {
    id: 'hrv',
    title: 'Heart Rate Variability (HRV)',
    icon: '💓',
    summary: 'The key measure of stress resilience',
    content: [
      'Heart Rate Variability (HRV) measures the tiny variations in time between each heartbeat. Contrary to what you might expect, a higher variability is healthier — it means your nervous system is flexible and responsive.',
      'Low HRV is associated with chronic stress, anxiety, depression, and increased cardiovascular risk. High HRV indicates strong stress resilience and good autonomic balance.',
      'Breathing at approximately 5.5 breaths per minute (called "resonance frequency breathing") has been shown to maximize HRV. This is the scientific basis behind most breathing exercises.',
      'Even a single 5-minute session of slow breathing can measurably improve HRV. Regular practice creates lasting improvements in baseline HRV.',
    ],
    source: 'Lehrer & Gevirtz, 2014 — Applied Psychophysiology and Biofeedback',
  },
  {
    id: 'stress-response',
    title: 'The Stress Response',
    icon: '⚡',
    summary: 'Understanding fight-or-flight and how breath resets it',
    content: [
      'When you perceive a threat, your sympathetic nervous system activates the "fight or flight" response: your heart races, breathing quickens, muscles tense, and stress hormones flood your body.',
      'This response evolved for physical dangers, but modern stressors (work deadlines, social pressure, information overload) trigger it chronically. Chronic activation leads to anxiety, insomnia, and health problems.',
      'Slow, controlled breathing is one of the fastest ways to interrupt this stress cycle. By consciously slowing your breath, you send a direct signal to your brainstem that you are safe.',
      'This is why breathing techniques are recommended as a first-line intervention for anxiety by many clinical guidelines — they work quickly, have no side effects, and can be practiced anywhere.',
    ],
    source: 'Zaccaro et al., 2018 — Frontiers in Human Neuroscience',
  },
  {
    id: 'exhale-science',
    title: 'Why Exhales Calm You',
    icon: '🌬️',
    summary: 'The science behind the extended exhale',
    content: [
      'During inhalation, your heart rate naturally speeds up slightly. During exhalation, it slows down. This is called respiratory sinus arrhythmia (RSA) and is a normal, healthy response.',
      'When you make your exhale longer than your inhale, you spend more time in the "slowing" phase. This tips the balance of your nervous system toward parasympathetic dominance — the calm state.',
      'A 2023 Stanford study by Dr. Andrew Huberman found that "cyclic sighing" (a double inhale followed by an extended exhale) was more effective than mindfulness meditation for reducing anxiety and improving mood.',
      'This is why techniques like 4-8 breathing (inhale 4, exhale 8) and extended exhale breathing are among the most effective tools for rapid anxiety relief.',
    ],
    source: 'Balban et al., 2023 — Cell Reports Medicine (Stanford)',
  },
  {
    id: 'pranayama-tradition',
    title: 'Pranayama: Ancient Wisdom',
    icon: '🙏',
    summary: 'Thousands of years of breathing practice',
    content: [
      'Pranayama is the yogic discipline of breath control, documented in texts dating back over 2,500 years. The word comes from "prana" (life force / breath) and "ayama" (extension / control).',
      'Ancient yogic texts like the Hatha Yoga Pradipika describe breathwork as the most direct path to calming the mind. Modern science is now confirming many of these traditional observations.',
      'Nadi Shodhana (alternate nostril breathing), one of the oldest pranayama techniques, has been shown in clinical studies to balance autonomic nervous system activity — exactly as traditional texts claimed.',
      'While we present these techniques in a science-based, secular context, we honor the rich traditions from which they originate. Many effective modern breathing protocols are rooted in ancient pranayama.',
    ],
    source: 'Saoji et al., 2019 — Journal of Ayurveda and Integrative Medicine',
  },
];

export const safetyContent = {
  disclaimer:
    'BreathFlow is a wellness tool for general relaxation and stress management. It is not a medical device and does not diagnose, treat, cure, or prevent any disease or condition. Always consult a healthcare professional for medical concerns.',
  generalSafety: [
    'Always breathe gently — never force or strain your breath.',
    'If you feel dizzy, lightheaded, or uncomfortable, stop and breathe normally.',
    'Start with shorter sessions (5 minutes) and gradually increase.',
    'Practice in a safe position — seated or lying down.',
    'Do not practice breathing exercises while driving or operating machinery.',
  ],
  conditions: [
    {
      condition: 'Heart conditions',
      advice: 'If you have a heart condition, arrhythmia, or uncontrolled blood pressure, consult your doctor before practicing breath holds.',
    },
    {
      condition: 'Pregnancy',
      advice: 'Gentle slow breathing and diaphragmatic breathing are generally safe. Avoid prolonged breath holds. Consult your healthcare provider.',
    },
    {
      condition: 'Panic disorder or PTSD',
      advice: 'Start with simple diaphragmatic breathing only. Avoid breath holds until comfortable. Consider working with a therapist who incorporates breathwork.',
    },
    {
      condition: 'Respiratory conditions (asthma, COPD)',
      advice: 'Slow, gentle breathing is generally beneficial. Avoid any technique that feels uncomfortable. Keep your rescue inhaler nearby.',
    },
    {
      condition: 'Epilepsy',
      advice: 'Avoid hyperventilation-based techniques. Slow breathing at your natural pace is safest. Consult your neurologist.',
    },
  ],
  beginnerTips: [
    'Start with Diaphragmatic Breathing — it is the safest and most fundamental technique.',
    'Practice for just 5 minutes a day to begin. Consistency matters more than duration.',
    'Do not worry about doing it "perfectly" — any slow, intentional breathing is beneficial.',
    'Practice at the same time each day to build a habit (morning or before bed works well).',
    'If a technique feels uncomfortable, switch to a simpler one. There is no pressure to progress.',
  ],
};
