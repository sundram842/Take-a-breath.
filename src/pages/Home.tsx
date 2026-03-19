import { useNavigate } from 'react-router-dom';
import { breathingTechniques } from '../data/techniques';
import { useApp } from '../context/AppContext';
import { ArrowRight, BookOpen, Shield } from 'lucide-react';
import { useEffect, useReducer, useRef, useState, type HtmlHTMLAttributes } from 'react';

export default function Home() {
  const navigate = useNavigate();
  const { settings } = useApp();
  const buttonRef = useRef<HTMLHeadingElement>(null);

  const visibleTechniques = settings.beginnerMode
    ? breathingTechniques.filter((t) => t.difficulty === 'beginner')
    : breathingTechniques;

  const recommended = breathingTechniques.find((t) => t.id === 'diaphragmatic')!;

  const handleFocus = () => {
    const el = buttonRef.current;
    if (!el) return;

    el.classList.add("active-gradient");
  };

  const handleFocusOut = () => {
    const el = buttonRef.current;
    if (!el) return;

    el.classList.remove("active-gradient");
  };

  function reduse(state: any, action: any) {
    switch (action) {
      case "increment":
        return { count: state.count + 1 };
      case "decrement":
        return { count: state.count - 1 }
    }
  }

  const [re, setre] = useReducer(reduse, { count: 0 });

  const [debounce, setDebounse] = useState<string>('');

  useEffect(()=>{

    const debounceTime = setTimeout(()=>{
     console.log(debounce, "debounce time");
     
    },1000)

    return(()=>{
      if(debounceTime){
        clearTimeout(debounceTime)
      }
    })

  },[debounce])


  return (
    <div className="home-page">
      {/* Hero — one-click start */}
      <section className="hero" role="banner">
        <div className="hero-content">
          <h1 className="breathing-text" ref={buttonRef} onMouseEnter={handleFocus} onMouseLeave={handleFocusOut}>Take a breath.</h1>
          <p>
            Science-backed breathing exercises to reduce stress, sharpen focus, and
            improve your well-being. Just 5 minutes a day.
          </p>
          <button
            className="hero-start-btn"
            onClick={() => navigate(`/practice/${recommended.id}`)}
            aria-label="Start breathing practice"
          >
            <span className="hero-start-text">Start Breathing</span>
            <ArrowRight size={20} />
          </button>
          <span className="hero-hint">
            Recommended: {recommended.name} · {settings.defaultDuration} min
          </span>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-orb">
            <div className="hero-orb-inner" />
          </div>
        </div>
      </section>

      {/* Quick technique selection */}
      <section className="techniques-section" aria-label="Breathing techniques">
        <div className="section-header">
          <h2>Choose a Practice</h2>
          <button className="text-link" onClick={() => navigate('/techniques')}>
            View all <ArrowRight size={14} />
          </button>
        </div>

        <div className="techniques-grid">
          {visibleTechniques.map((technique) => (
            <button
              key={technique.id}
              className="technique-card"
              style={{ '--card-color': technique.color } as React.CSSProperties}
              onClick={() => navigate(`/practice/${technique.id}`)}
              aria-label={`Practice ${technique.name}`}
            >
              <div className="technique-card-top">
                <span className="technique-icon">{technique.icon}</span>
                <span className="technique-difficulty">{technique.difficulty}</span>
              </div>
              <h3>{technique.name}</h3>
              <p className="technique-tagline">{technique.tagline}</p>
              <div className="technique-meta">
                <span>{technique.phases.map((p) => p.duration).join('–')}s</span>
                <span>·</span>
                <span>~{technique.breathsPerMinute} breaths/min</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Quick links */}
      <section className="quick-links">
        <button className="quick-link-card" onClick={() => navigate('/learn')}>
          <BookOpen size={20} />
          <div>
            <strong>Learn the Science</strong>
            <span>Understand why breathing works</span>
          </div>
          <ArrowRight size={16} />
        </button>
        <button className="quick-link-card" onClick={() => navigate('/safety')}>
          <Shield size={20} />
          <div>
            <strong>Safety Information</strong>
            <span>Contraindications and guidelines</span>
          </div>
          <ArrowRight size={16} />
        </button>
      </section>
      <button onClick={() => { setre('increment') }}>+</button>
      <button onClick={() => { setre('decrement') }}>-</button>
      <input type='text' value={debounce} onChange={(e) => { setDebounse(e.target.value) }} />

    </div>
  );
}
