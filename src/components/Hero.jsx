import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import { GithubMark, LinkedinMark } from './Icons'
import { finalist, profile } from '../data/portfolio'
import Portrait from './Portrait'

function Laurel() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 46" fill="currentColor">
      <path d="M22 44C4 36 2 17 13 5" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <path d="M11 8Q12 2 18 1Q17 6 11 8M8 14Q4 10 8 4Q10 9 8 14M8 15Q10 9 16 9Q13 14 8 15
        M6 22Q1 19 2 12Q7 16 6 22M6 23Q7 17 13 15Q12 21 6 23
        M8 31Q2 29 1 22Q7 24 8 31M9 31Q7 25 12 21Q13 27 9 31
        M14 39Q7 39 4 32Q11 33 14 39M14 38Q10 33 14 28Q17 33 14 38
        M22 44Q16 47 10 42Q16 40 22 44M21 43Q16 40 18 34Q22 37 21 43" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="overview" className="hero" aria-labelledby="identity">
      <div className="intro">
        <a className="finalist-badge" href="#achievements" aria-label={`${finalist.event} Finalist`}>
          <Laurel />
          <span>{finalist.organizers} <small>Hackathon Finalist</small></span>
          <Laurel />
        </a>
        <h1 id="identity">{profile.name}<span aria-hidden="true">.</span></h1>
        <p className="role">AI/ML Engineer <span>·</span> AI Product Builder</p>
        <p className="tagline">I like finding out what machines see that we miss.</p>
        <div className="hero-actions">
          <a className="button solid" href="#projects">Explore My Work <ArrowDown size={17} /></a>
          <a className="button resume-button" href={profile.resume} target="_blank" rel="noreferrer">
            <FileText size={17} /> View Résumé
          </a>
        </div>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer"><GithubMark size={19} /> GitHub <ArrowUpRight size={14} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinMark size={19} /> LinkedIn <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <Portrait />
    </section>
  )
}
