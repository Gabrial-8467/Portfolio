import { useState, useRef } from 'react';
import { ArrowUpRight, Code2, BookOpen } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import CaseStudyModal from './CaseStudyModal';
import { caseStudies } from '../data/caseStudies';

function ProjectCard({ project, index, onOpenCaseStudy }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const node = cardRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const tags = Array.isArray(project.tags) ? project.tags : [];
  const projectNumber = String(index + 1).padStart(2, '0');
  const hasCaseStudy = Boolean(project.caseStudyId && caseStudies[project.caseStudyId]);

  return (
    <div
      ref={cardRef}
      className={`project-showcase-card ${isHovered ? 'hovered' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      data-cursor={hasCaseStudy ? 'CASE STUDY' : 'VIEW'}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      {/* Top Meta Bar */}
      <div className="project-card-topbar">
        <div className="project-number">{projectNumber}</div>
        <div className="project-meta-tag">{project.meta || 'Full Stack Project'}</div>
      </div>

      {/* Title & Description */}
      <div className="project-content-block">
        <h3 className="project-name">{project.name}</h3>
        <p className="project-desc">{project.desc}</p>

        {/* Tech Stack Pills */}
        <div className="project-tags-list">
          {tags.map((tag) => (
            <span key={tag} className="tech-tag-pill">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Link Footer */}
      <div className="project-card-footer">
        {hasCaseStudy ? (
          <button
            type="button"
            onClick={() => onOpenCaseStudy(caseStudies[project.caseStudyId])}
            className="project-action-link case-study-action-btn"
            data-cursor="READ"
          >
            <span>Read Case Study</span>
            <span className="action-circle-icon"><BookOpen size={16} /></span>
          </button>
        ) : project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="project-action-link"
            data-cursor="OPEN"
          >
            <span>Explore Repository</span>
            <span className="action-circle-icon"><ArrowUpRight size={16} /></span>
          </a>
        ) : (
          <span className="project-action-link disabled">Production Internal</span>
        )}
      </div>
    </div>
  );
}

export default function Projects({ projects = [] }) {
  const [sectionRef, isInView] = useInView({ threshold: 0.1 });
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const projectList = Array.isArray(projects) && projects.length > 0 ? projects : [];

  const companyCount = projectList.filter((p) => p.category === 'company' || Boolean(p.caseStudyId)).length;
  const personalCount = projectList.filter((p) => p.category === 'personal' || (!p.caseStudyId && Boolean(p.link))).length;

  const filteredList = projectList.filter((project) => {
    if (activeTab === 'company') return project.category === 'company' || Boolean(project.caseStudyId);
    if (activeTab === 'personal') return project.category === 'personal' || (!project.caseStudyId && Boolean(project.link));
    return true;
  });

  return (
    <section id="projects" ref={sectionRef} className="projects-modern-section">
      <div className="section-container">
        {/* Section Heading */}
        <div className="section-header-row">
          <div>
            <div className="card-badge">
              <Code2 size={14} /> Selected Works
            </div>
            <h2 className="section-main-title">Engineered to Perform</h2>
          </div>
          <p className="section-header-desc">
            A curated showcase of enterprise production platforms, financial concurrency architectures, and personal open-source applications.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="projects-filter-bar">
          <button
            type="button"
            className={`projects-tab-pill ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
            data-cursor="ALL"
          >
            All Works <span className="tab-count-badge">{projectList.length}</span>
          </button>
          <button
            type="button"
            className={`projects-tab-pill ${activeTab === 'company' ? 'active' : ''}`}
            onClick={() => setActiveTab('company')}
            data-cursor="ENTERPRISE"
          >
            Enterprise Case Studies <span className="tab-count-badge">{companyCount}</span>
          </button>
          <button
            type="button"
            className={`projects-tab-pill ${activeTab === 'personal' ? 'active' : ''}`}
            onClick={() => setActiveTab('personal')}
            data-cursor="PERSONAL"
          >
            Personal Projects <span className="tab-count-badge">{personalCount}</span>
          </button>
        </div>

        {/* Projects Grid */}
        <div className={`projects-showcase-grid ${isInView ? 'in-view' : ''}`}>
          {filteredList.map((project, index) => (
            <ProjectCard
              key={project.name || index}
              project={project}
              index={index}
              onOpenCaseStudy={(study) => setSelectedStudy(study)}
            />
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />
    </section>
  );
}
