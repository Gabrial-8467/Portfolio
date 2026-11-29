import { useEffect } from 'react';
import {
  X,
  ShieldCheck,
  Cpu,
  Layers,
  Calendar,
  Briefcase,
  Building2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

export default function CaseStudyModal({ study, onClose }) {
  useEffect(() => {
    if (!study) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div className="case-study-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="case-study-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="case-study-header">
          <div className="case-study-header-text">
            <span className="case-study-badge">
              <ShieldCheck size={13} /> {study.badge}
            </span>
            <h2 className="case-study-title">{study.title}</h2>
            <p className="case-study-subtitle">{study.subtitle}</p>
          </div>
          <button
            type="button"
            className="case-study-close-btn"
            onClick={onClose}
            aria-label="Close Case Study"
          >
            <X size={20} />
          </button>
        </div>

        {/* Quick Meta Stats */}
        <div className="case-study-meta-bar">
          <div className="meta-bar-item">
            <Briefcase size={14} />
            <span><strong>Role:</strong> {study.role}</span>
          </div>
          <div className="meta-bar-item">
            <Calendar size={14} />
            <span><strong>Timeline:</strong> {study.timeline}</span>
          </div>
          <div className="meta-bar-item">
            <Building2 size={14} />
            <span><strong>Context:</strong> {study.organization}</span>
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="case-study-tech-wrap">
          <span className="tech-label">Engineered With:</span>
          <div className="tech-pills-row">
            {study.stack.map((tech) => (
              <span key={tech} className="case-study-tech-pill">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Body Scrollable Content */}
        <div className="case-study-body">
          {/* Executive Overview & Problem */}
          <div className="case-study-section">
            <h3 className="section-title">
              <Layers size={18} /> Executive Summary &amp; Business Context
            </h3>
            <p className="section-paragraph">{study.overview}</p>
            <div className="problem-callout-card">
              <div className="problem-icon">
                <AlertCircle size={20} />
              </div>
              <div>
                <strong>The Core Engineering Challenge:</strong>
                <p>{study.problem}</p>
              </div>
            </div>
          </div>

          {/* System Architecture */}
          {study.architecture && (
            <div className="case-study-section">
              <h3 className="section-title">
                <Cpu size={18} /> Architectural Blueprint
              </h3>
              <div className="architecture-grid">
                {study.architecture.map((item) => (
                  <div key={item.title} className="architecture-card">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Engineering Challenges & Solutions */}
          <div className="case-study-section">
            <h3 className="section-title">
              <ShieldCheck size={18} /> Key Technical Challenges &amp; Solutions
            </h3>
            <div className="challenges-list">
              {study.challenges.map((ch, idx) => (
                <div key={ch.title} className="challenge-item-card">
                  <div className="challenge-num">{String(idx + 1).padStart(2, '0')}</div>
                  <div className="challenge-content">
                    <h4 className="challenge-heading">{ch.title}</h4>
                    <div className="challenge-split">
                      <div className="challenge-col challenge-risk">
                        <span className="split-label risk">Obstacle / Risk:</span>
                        <p>{ch.problem}</p>
                      </div>
                      <div className="challenge-col challenge-sol">
                        <span className="split-label sol">Implemented Solution:</span>
                        <p>{ch.solution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Measurable Impact & Metrics */}
          {study.results && (
            <div className="case-study-section">
              <h3 className="section-title">
                <Sparkles size={18} /> Measurable Business Results &amp; Reliability
              </h3>
              <div className="metrics-summary-grid">
                {study.results.map((res) => (
                  <div key={res.label} className="metric-box">
                    <div className="metric-value">{res.metric}</div>
                    <div className="metric-label">{res.label}</div>
                    <p className="metric-detail">{res.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="case-study-footer">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
}
