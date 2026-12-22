import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight, ArrowDown, ArrowUp, FileText, X } from 'lucide-react'
import { projects } from '../data/portfolio'
import { GithubMark } from './Icons'
import SectionHeader from './SectionHeader'
import ProjectPreview from './ProjectPreview'

const featuredCount = 4

function Links({ project }) {
  const { github, demo, paper, screenshots } = project.links
  return (
    <div className="project-links">
      <a href={github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
        <GithubMark size={16} /> GitHub
      </a>
      {demo && <a href={demo} target="_blank" rel="noreferrer">
        {demo.endsWith('.gif') ? 'Demo GIF' : 'Live demo'} <ArrowUpRight size={15} />
      </a>}
      {paper && <a href={paper} target="_blank" rel="noreferrer"><FileText size={15} /> Paper</a>}
      {screenshots && <a href={screenshots} target="_blank" rel="noreferrer">Screenshots <ArrowUpRight size={15} /></a>}
    </div>
  )
}

function Tags({ items }) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const element = dialog.current
    element.showModal()
    // Close before React removes the dialog so the browser restores trigger focus.
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} aria-labelledby="project-title"
      onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <article className="dialog-body">
        <button aria-label="Close project" className="icon-button" onClick={onClose}><X size={20} /></button>
        <ProjectPreview id={project.id} />
        <div className="dialog-copy">
          <h2 id="project-title">{project.title}</h2>
          <p>{project.description}</p>
          <h3>{project.result}</h3>
          <p>{project.detail}</p>
          <Tags items={project.tech} />
          <Links project={project} />
          {project.id === 'mri' && <p className="credit">
            Illustrative MRI by <a href="https://commons.wikimedia.org/wiki/File:Knee_MRI_t1_tse_sag-R.ogg" target="_blank" rel="noreferrer">Ptrump16</a>, still from the original video,{' '}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>.
          </p>}
        </div>
      </article>
    </dialog>
  )
}

function ProjectCard({ project, onSelect }) {
  return (
    <article className="project-card">
      <ProjectPreview id={project.id} />
      <div className="project-copy">
        <h3>
          <button onClick={() => onSelect(project)} aria-haspopup="dialog">
            {project.title}<ArrowRight size={21} />
          </button>
        </h3>
        <p>{project.description}</p>
        <Tags items={project.tech.slice(0, 3)} />
        <Links project={project} />
      </div>
    </article>
  )
}

export default function Projects({ onSelect }) {
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef(null)
  const archive = useRef(null)

  function showFeatured() {
    setExpanded(false)
    toggle.current.focus({ preventScroll: true })
    document.getElementById('projects').scrollIntoView()
  }

  function showAll() {
    setExpanded(true)
    requestAnimationFrame(() => {
      archive.current.focus({ preventScroll: true })
      archive.current.scrollIntoView()
    })
  }

  return (
    <section id="projects" className="section" aria-label="Projects">
      <SectionHeader title="Featured projects">
        <button ref={toggle} className="inline-link" aria-expanded={expanded} aria-controls="archive"
          onClick={expanded ? showFeatured : showAll}>
          {expanded ? <>Show featured <ArrowUp size={17} /></> : <>View all projects <ArrowDown size={17} /></>}
        </button>
      </SectionHeader>
      <div className="project-grid">
        {projects.slice(0, featuredCount).map(project => (
          <ProjectCard project={project} key={project.id} onSelect={onSelect} />
        ))}
      </div>
      <div id="archive" ref={archive} tabIndex={-1} hidden={!expanded}>
        {expanded && <>
          <SectionHeader title="More projects">
            <button className="inline-link" onClick={showFeatured}>Show fewer <ArrowUp size={17} /></button>
          </SectionHeader>
          <div className="project-grid more">
            {projects.slice(featuredCount).map(project => (
              <ProjectCard project={project} key={project.id} onSelect={onSelect} />
            ))}
          </div>
        </>}
      </div>
    </section>
  )
}
