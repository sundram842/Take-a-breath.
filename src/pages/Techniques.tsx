import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { breathingTechniques } from '../data/techniques';
import { useApp } from '../context/AppContext';
import { Play, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';

export default function Techniques() {
  const navigate = useNavigate();
  const { settings } = useApp();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'beginner' | 'intermediate'>('all');

  const filtered = filter === 'all'
    ? breathingTechniques
    : breathingTechniques.filter((t) => t.difficulty === filter);

  return (
    <div className="techniques-page">
      <h1>Techniques Library</h1>
      <p className="page-subtitle">
        Evidence-based breathing techniques, each with step-by-step guidance and safety information.
      </p>

      <div className="filter-bar" role="radiogroup" aria-label="Filter by difficulty">
        {(['all', 'beginner', 'intermediate'] as const).map((f) => (
          <button
            key={f}
            className={`filter-chip ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
            role="radio"
            aria-checked={filter === f}
          >
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="technique-list">
        {filtered.map((tech) => {
          const isExpanded = expanded === tech.id;
          const isHidden = settings.beginnerMode && tech.difficulty !== 'beginner';

          return (
            <div
              key={tech.id}
              className={`technique-detail-card ${isHidden ? 'dimmed' : ''}`}
              style={{ '--card-color': tech.color } as React.CSSProperties}
            >
              <button
                className="technique-detail-header"
                onClick={() => setExpanded(isExpanded ? null : tech.id)}
                aria-expanded={isExpanded}
              >
                <div className="technique-detail-left">
                  <span className="technique-icon-lg">{tech.icon}</span>
                  <div>
                    <h3>{tech.name}</h3>
                    <span className="technique-tagline">{tech.tagline}</span>
                  </div>
                </div>
                <div className="technique-detail-right">
                  <span className="difficulty-badge" data-level={tech.difficulty}>
                    {tech.difficulty}
                  </span>
                  {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>

              {isExpanded && (
                <div className="technique-detail-body">
                  <p className="tech-description">{tech.description}</p>

                  <div className="tech-section">
                    <h4>Benefits</h4>
                    <ul>
                      {tech.benefits.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>

                  <div className="tech-section">
                    <h4>How to Practice</h4>
                    <ol>
                      {tech.steps.map((s, i) => <li key={i}>{s}</li>)}
                    </ol>
                  </div>

                  <div className="tech-section">
                    <h4>Why It Works</h4>
                    <p>{tech.scienceBrief}</p>
                  </div>

                  <div className="tech-section">
                    <h4>Safety Notes</h4>
                    <ul className="safety-list">
                      {tech.safetyNotes.map((n, i) => <li key={i}>{n}</li>)}
                    </ul>
                  </div>

                  {tech.contraindications.length > 0 && (
                    <div className="tech-section caution-section">
                      <h4><AlertTriangle size={14} /> Contraindications</h4>
                      <ul>
                        {tech.contraindications.map((c, i) => <li key={i}>{c}</li>)}
                      </ul>
                    </div>
                  )}

                  <div className="tech-timing">
                    <span>Timing: {tech.phases.map((p) => `${p.label} ${p.duration}s`).join(' → ')}</span>
                    <span>~{tech.breathsPerMinute} breaths/min</span>
                  </div>

                  <button
                    className="btn-primary"
                    onClick={() => navigate(`/practice/${tech.id}`)}
                    aria-label={`Start ${tech.name} practice`}
                  >
                    <Play size={16} />
                    <span>Start Practice</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
