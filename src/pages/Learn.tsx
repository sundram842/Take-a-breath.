import { useState } from 'react';
import { scienceTopics } from '../data/science';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

export default function Learn() {
  const [expanded, setExpanded] = useState<string | null>(scienceTopics[0]?.id ?? null);

  return (
    <div className="learn-page">
      <h1>The Science of Breathing</h1>
      <p className="page-subtitle">
        Understand why controlled breathing is one of the most effective, evidence-based
        tools for managing stress, anxiety, and overall well-being.
      </p>

      <div className="science-cards">
        {scienceTopics.map((topic) => {
          const isOpen = expanded === topic.id;
          return (
            <div key={topic.id} className="science-card">
              <button
                className="science-card-header"
                onClick={() => setExpanded(isOpen ? null : topic.id)}
                aria-expanded={isOpen}
              >
                <div className="science-card-left">
                  <span className="science-icon">{topic.icon}</span>
                  <div>
                    <h3>{topic.title}</h3>
                    <p className="science-summary">{topic.summary}</p>
                  </div>
                </div>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>

              {isOpen && (
                <div className="science-card-body">
                  {topic.content.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                  <div className="science-source">
                    <ExternalLink size={12} />
                    <span>{topic.source}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="learn-note">
        <p>
          <strong>A note on evidence:</strong> The information presented here is based on
          peer-reviewed research. However, individual experiences may vary. Breathing
          exercises are a complement to, not a substitute for, professional medical or
          psychological treatment.
        </p>
      </div>
    </div>
  );
}
