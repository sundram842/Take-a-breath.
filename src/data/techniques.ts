import type { BreathingTechnique } from '../types';

export const breathingTechniques: BreathingTechnique[] = [
  {
    id: 'diaphragmatic',
    name: 'Diaphragmatic Breathing',
    tagline: 'The foundation of all breathwork',
    description:
      'Deep belly breathing that fully engages the diaphragm. This is the most natural and foundational breathing pattern, activating the parasympathetic nervous system to promote calm.',
    scienceBrief:
      'Diaphragmatic breathing stimulates the vagus nerve, lowering cortisol and heart rate. Research shows it significantly reduces physiological markers of stress and improves heart rate variability (HRV).',
    benefits: [
      'Activates parasympathetic (rest-and-digest) response',
      'Lowers cortisol and blood pressure',
      'Improves oxygen exchange efficiency',
      'Reduces muscle tension and anxiety',
    ],
    safetyNotes: [
      'This is the safest breathing technique — suitable for everyone.',
      'If you feel dizzy, return to your normal breathing pace.',
      'Breathe gently — never force the breath.',
    ],
    contraindications: [],
    difficulty: 'beginner',
    breathsPerMinute: 6,
    phases: [
      { name: 'inhale', label: 'Breathe In', duration: 4, instruction: 'Breathe in slowly through your nose, letting your belly expand' },
      { name: 'exhale', label: 'Breathe Out', duration: 6, instruction: 'Exhale gently through your mouth, letting your belly fall' },
    ],
    steps: [
      'Sit or lie down in a comfortable position.',
      'Place one hand on your chest and one on your belly.',
      'Breathe in slowly through your nose for 4 seconds — feel your belly rise.',
      'Exhale gently through your mouth for 6 seconds — feel your belly fall.',
      'Your chest should stay relatively still.',
      'Continue at a calm, natural rhythm.',
    ],
    icon: '🫁',
    color: '#6ABFA3',
  },
  {
    id: 'box-breathing',
    name: 'Box Breathing',
    tagline: 'Calm, focused, balanced',
    description:
      'A structured technique with equal-length phases: inhale, hold, exhale, hold. Used by first responders and military professionals for focus under pressure.',
    scienceBrief:
      'The brief breath holds activate the baroreflex, helping regulate blood pressure and heart rate. Equal timing creates rhythmic autonomic balance, improving focus while reducing anxiety.',
    benefits: [
      'Reduces stress and anxiety quickly',
      'Sharpens focus and mental clarity',
      'Regulates the autonomic nervous system',
      'Improves emotional control',
    ],
    safetyNotes: [
      'The breath holds are short (4 seconds) and safe for most people.',
      'Never strain or force the holds — they should feel comfortable.',
      'If you feel lightheaded, skip the holds and just breathe slowly.',
    ],
    contraindications: [
      'If you have uncontrolled high blood pressure, consult your doctor before practicing breath holds.',
      'Those with panic disorder may find holds uncomfortable — start with shorter holds (2s).',
    ],
    difficulty: 'beginner',
    breathsPerMinute: 4,
    phases: [
      { name: 'inhale', label: 'Breathe In', duration: 4, instruction: 'Inhale slowly and steadily through your nose' },
      { name: 'hold', label: 'Hold', duration: 4, instruction: 'Gently hold your breath — stay relaxed' },
      { name: 'exhale', label: 'Breathe Out', duration: 4, instruction: 'Exhale slowly and completely' },
      { name: 'holdAfterExhale', label: 'Hold', duration: 4, instruction: 'Rest with empty lungs — stay calm' },
    ],
    steps: [
      'Find a comfortable seated position with your back straight.',
      'Inhale through your nose for 4 seconds.',
      'Hold your breath gently for 4 seconds.',
      'Exhale completely through your mouth for 4 seconds.',
      'Hold with empty lungs for 4 seconds.',
      'Repeat the cycle. Aim for at least 4 rounds.',
    ],
    icon: '◻️',
    color: '#7BA0CC',
  },
  {
    id: 'slow-paced',
    name: 'Slow Paced Breathing',
    tagline: '5–6 breaths per minute for deep calm',
    description:
      'The most researched breathing technique for stress reduction. Simply breathe at a rate of 5–6 breaths per minute to maximize heart rate variability and parasympathetic activation.',
    scienceBrief:
      'Breathing at ~5.5 breaths/min (resonance frequency) maximizes heart rate variability (HRV), the gold standard measure of stress resilience. This rate synchronizes heart, lung, and blood pressure rhythms.',
    benefits: [
      'Maximizes heart rate variability (HRV)',
      'Strongest evidence for anxiety reduction',
      'Improves baroreflex sensitivity',
      'Enhances overall stress resilience',
    ],
    safetyNotes: [
      'This is a very safe, gentle practice.',
      'Simply slow your natural breathing — no force needed.',
      'If the pace feels too slow, start with a shorter cycle and gradually extend.',
    ],
    contraindications: [],
    difficulty: 'beginner',
    breathsPerMinute: 5.5,
    phases: [
      { name: 'inhale', label: 'Breathe In', duration: 5, instruction: 'Inhale smoothly and deeply through your nose' },
      { name: 'exhale', label: 'Breathe Out', duration: 6, instruction: 'Exhale slowly and fully, releasing all tension' },
    ],
    steps: [
      'Sit comfortably with your eyes closed or softly focused.',
      'Begin breathing at a natural pace to settle in.',
      'Gradually slow your inhale to about 5 seconds.',
      'Extend your exhale to about 6 seconds.',
      'Let the breath flow continuously — no pauses needed.',
      'Maintain this rhythm for the full session.',
    ],
    icon: '🌊',
    color: '#8B9DC3',
  },
  {
    id: 'alternate-nostril',
    name: 'Alternate Nostril Breathing',
    tagline: 'Balance body and mind',
    description:
      'A traditional pranayama technique (Nadi Shodhana) that alternates airflow between nostrils. Promotes balance between the sympathetic and parasympathetic nervous systems.',
    scienceBrief:
      'Research shows this technique balances activity between left and right brain hemispheres, reduces blood pressure, and lowers perceived stress. It modulates autonomic tone toward parasympathetic dominance.',
    benefits: [
      'Balances the nervous system',
      'Reduces blood pressure and heart rate',
      'Improves respiratory function',
      'Enhances mental clarity and calm',
    ],
    safetyNotes: [
      'In beginner mode, no breath retention is included — just gentle alternation.',
      'Breathe gently — never block the nostril too firmly.',
      'If one nostril is congested, practice regular slow breathing instead.',
    ],
    contraindications: [
      'Avoid during active sinus infection or severe nasal congestion.',
      'If you have had recent nasal surgery, consult your doctor first.',
    ],
    difficulty: 'intermediate',
    breathsPerMinute: 5,
    phases: [
      { name: 'inhale', label: 'Inhale Left', duration: 4, instruction: 'Close right nostril, inhale through left' },
      { name: 'exhale', label: 'Exhale Right', duration: 6, instruction: 'Close left nostril, exhale through right' },
      { name: 'inhale', label: 'Inhale Right', duration: 4, instruction: 'Keep left closed, inhale through right' },
      { name: 'exhale', label: 'Exhale Left', duration: 6, instruction: 'Close right nostril, exhale through left' },
    ],
    steps: [
      'Sit comfortably with a tall spine.',
      'Use your right thumb to close your right nostril.',
      'Inhale slowly through your left nostril (4 seconds).',
      'Close your left nostril with your ring finger.',
      'Open and exhale through your right nostril (6 seconds).',
      'Inhale through the right nostril (4 seconds).',
      'Close right, exhale through left (6 seconds).',
      'This completes one cycle. Repeat.',
    ],
    icon: '🧘',
    color: '#C4956A',
  },
  {
    id: 'extended-exhale',
    name: 'Extended Exhale Breathing',
    tagline: 'Lengthen the exhale, deepen the calm',
    description:
      'A simple yet powerful technique where the exhale is deliberately longer than the inhale. This directly activates the parasympathetic nervous system, making it ideal for anxiety and sleep.',
    scienceBrief:
      'Exhalation activates the vagus nerve and triggers the parasympathetic response more strongly than inhalation. A 2023 Stanford study found that cyclic sighing (extended exhale) was more effective than meditation for reducing anxiety.',
    benefits: [
      'Strongest parasympathetic activation of any simple technique',
      'Highly effective for pre-sleep relaxation',
      'Reduces acute anxiety in minutes',
      'Easy to learn and practice anywhere',
    ],
    safetyNotes: [
      'Very safe and gentle — suitable for complete beginners.',
      'Do not force the exhale — let it be slow and natural.',
      'If the 8-second exhale feels too long, start with 6 seconds.',
    ],
    contraindications: [],
    difficulty: 'beginner',
    breathsPerMinute: 5,
    phases: [
      { name: 'inhale', label: 'Breathe In', duration: 4, instruction: 'Inhale gently and fully through your nose' },
      { name: 'exhale', label: 'Long Exhale', duration: 8, instruction: 'Exhale very slowly through pursed lips or nose' },
    ],
    steps: [
      'Find a comfortable position — sitting or lying down.',
      'Close your eyes and take a few normal breaths.',
      'Inhale through your nose for 4 seconds.',
      'Exhale very slowly for 8 seconds — through pursed lips or nose.',
      'Focus on making the exhale smooth and even.',
      'Let each exhale carry away a little more tension.',
    ],
    icon: '🌙',
    color: '#9B8EC4',
  },
];
