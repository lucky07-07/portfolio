import { ArrowUpRight, Plus } from 'lucide-react'
import { certifications, contributions, education, papers } from '../data/portfolio'
import SectionHeader from './SectionHeader'

function EntryLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children} <ArrowUpRight size={14} />
    </a>
  )
}

function Disclosure({ id, label, children }) {
  return (
    <details id={id}>
      <summary>{label}<Plus size={19} /></summary>
      <ul className="entries">{children}</ul>
    </details>
  )
}

export default function About() {
  return (
    <section className="section about" id="about" aria-label="About me">
      <div>
        <SectionHeader title="About me" />
        <p>I’m an M.Tech Data Science student at Amrita Vishwa Vidyapeetham in Bengaluru. I work on computer vision and multilingual AI, from reading MRI scans to captioning images in Kannada.</p>
      </div>
      <div>
        <Disclosure id="research" label="Research & publications">
          {papers.map(({ title, venue, status, links }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{venue} · {status}</p>
              <div className="flex flex-wrap gap-x-5">
                {links.map(({ label, href }) => <EntryLink key={href} href={href}>{label}</EntryLink>)}
              </div>
            </li>
          ))}
        </Disclosure>
        <Disclosure id="opensource" label="Open source">
          {contributions.map(({ title, repo, href, status }) => (
            <li key={href}>
              <EntryLink href={href}>{repo}</EntryLink>
              <p>{status} · {title}</p>
            </li>
          ))}
        </Disclosure>
        <Disclosure id="education" label="Education">
          {education.map(({ title, years, school, score }) => (
            <li key={title}>
              <h3>{title} · {score}</h3>
              <p>{school} · {years}</p>
            </li>
          ))}
        </Disclosure>
        <Disclosure id="certifications" label="Certifications">
          {certifications.map(({ title, issuer, href, post }) => (
            <li key={title}>
              {href ? <EntryLink href={href}>{title}</EntryLink> : <h3>{title}</h3>}
              {issuer && <p>{issuer}</p>}
              {post && <p><EntryLink href={post}>LinkedIn credential</EntryLink></p>}
            </li>
          ))}
        </Disclosure>
      </div>
    </section>
  )
}
