import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

const links = [
  ['projects', 'Projects'],
  ['achievements', 'Achievements'],
  ['skills', 'Skills'],
  ['about', 'About'],
]

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = dark ? '#161616' : '#faf9f6'
  }, [dark])

  function toggle() {
    setDark(!dark)
    try {
      localStorage.setItem('theme', dark ? 'light' : 'dark')
    } catch {
      // Private browsing can disable storage. The current tab still switches.
    }
  }

  return (
    <button className="icon-button" onClick={toggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    if (!open) return
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    function outside(event) {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    const desktop = matchMedia('(min-width: 801px)')
    const close = () => setOpen(false)
    desktop.addEventListener('change', close)
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  return (
    <header ref={header} className="masthead">
      <div className="wrap nav-inner">
        <a href="#overview" aria-label="Anil Kumar home" className="brand" onClick={() => setOpen(false)}>
          <img src="/ak.svg" width="54" height="36" alt="" />
        </a>
        <div className="nav-actions flex items-center gap-3">
          <ThemeToggle />
          <a className="button solid" href="#contact" onClick={() => setOpen(false)}>
            Contact <ArrowUpRight size={16} />
          </a>
          <button ref={toggle} className="menu-toggle icon-button" aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="navigation" aria-label="Main" className={open ? 'is-open' : ''}>
          {links.map(([id, label]) => (
            <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
