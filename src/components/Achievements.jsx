import { ArrowUpRight, ArrowRight, Trophy } from 'lucide-react'
import { competitions, finalist, projects } from '../data/portfolio'
import SectionHeader from './SectionHeader'

export default function Achievements({ onSelect }) {
  return (
    <section className="section" id="achievements" aria-label="Achievements">
      <SectionHeader title="Achievements" />
      <article className="award">
        <div>
          <a className="event" href={finalist.href} target="_blank" rel="noreferrer" aria-label={finalist.event}>
            <img src="/wispr-flow.svg" width="104" height="29" alt="Wispr Flow" />
            ×
            <img src="/scaler.svg" width="102" height="22" alt="Scaler" />
            <ArrowUpRight size={17} />
          </a>
          <h3><Trophy size={25} /> Hackathon Finalist</h3>
          <button className="inline-link" onClick={() => onSelect(projects.find(p => p.id === 'namma'))} aria-haspopup="dialog">
            NammaVoice <ArrowRight size={17} />
          </button>
        </div>
        <ul className="tags">{finalist.features.map(item => <li key={item}>{item}</li>)}</ul>
      </article>
      <ul id="hackathons" className="competitions">
        {competitions.map(({ title, result, project, href }) => (
          <li key={title}>
            {href ? <a href={href} target="_blank" rel="noreferrer">{title} <ArrowUpRight size={15} /></a> : <span>{title}</span>}
            {project ? (
              <button aria-haspopup="dialog" onClick={() => onSelect(projects.find(p => p.id === project))}>
                {result} <ArrowRight size={16} />
              </button>
            ) : <strong>{result}</strong>}
          </li>
        ))}
      </ul>
    </section>
  )
}
