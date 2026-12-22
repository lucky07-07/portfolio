import { useState, useEffect } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../data/portfolio'
import SectionHeader from './SectionHeader'

function CopyEmail() {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(''), 2400)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Copied')
    } catch {
      setStatus('Select the address to copy it')
    }
  }

  return (
    <button className="icon-button" aria-label="Copy email address" onClick={copy}>
      {status === 'Copied' ? <Check size={18} /> : <Copy size={18} />}
      <span role="status">{status}</span>
    </button>
  )
}

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-label="Contact">
      <SectionHeader title="Get in touch" />
      <p>Open to AI/ML roles, internships and research collaborations.</p>
      <div className="email">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <CopyEmail />
      </div>
      <footer>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <div className="flex flex-wrap gap-x-5">
          {['GitHub', 'LinkedIn', 'Kaggle'].map(label => (
            <a key={label} href={profile[label.toLowerCase()]} target="_blank" rel="noreferrer">
              {label} <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
        <a className="icon-button" href="#overview" aria-label="Back to top"><ArrowUp size={19} /></a>
      </footer>
    </section>
  )
}
