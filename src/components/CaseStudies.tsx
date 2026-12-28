import { ArrowUpRight } from 'lucide-react';
import { caseStudies } from '../data/projects';
import ProjectPreview from './ProjectPreview';

export default function CaseStudies() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2 data-reveal>Selected projects<span>.</span></h2>
        {caseStudies.map((project, index) => (
          <article className="project" key={project.id} id={project.id}>
            <ProjectPreview project={project} />
            <div className="project-copy" data-reveal>
              <div className="project-meta">0{index + 1} &nbsp; / &nbsp; {project.category} &nbsp; · &nbsp; {project.language}</div>
              <h3>{project.title} {project.arabicLabel && <span lang="ar" dir="rtl">{project.arabicLabel}</span>}</h3>
              <p>{project.description}</p>
              {project.stats ? (
                <dl>{project.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>
              ) : (
                <ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
              )}
              <details>
                <summary>Tech stack</summary>
                <p>{project.stack.join(' · ')}</p>
              </details>
              <a className="pill" href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={'Open ' + project.title + ' live demo'}>
                Live demo <ArrowUpRight size={18} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
