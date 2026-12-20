import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = links.map((l) => document.getElementById(l.id))
      const current = sections.find((s) => {
        if (!s) return false
        const rect = s.getBoundingClientRect()
        return rect.top <= 100 && rect.bottom >= 100
      })
      if (current) setActive(current.id)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-950/90 backdrop-blur-xl border-b border-slate-800/60 shadow-2xl shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-mono font-bold text-lg tracking-tight group"
        >
          <span className="gradient-text">JK</span>
          <span className="text-slate-600 group-hover:text-accent transition-colors">.</span>
        </button>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => handleNav(l.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active === l.id
                    ? 'text-white bg-accent/15 border border-accent/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <a
          href="/Jayakumar_K_Resume.pdf"
          download="Jayakumar_K_Resume.pdf"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 text-accent-light text-sm font-semibold rounded-xl hover:bg-accent hover:text-white hover:border-accent transition-all duration-200"
        >
          Resume
        </a>

        <button
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800/60 text-slate-400 hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-navy-900/98 backdrop-blur-xl border-b border-slate-800 px-6 py-5 flex flex-col gap-1">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => handleNav(l.id)}
              className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active === l.id ? 'text-white bg-accent/15' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              {l.label}
            </button>
          ))}
          <a
            href="/Jayakumar_K_Resume.pdf"
            download="Jayakumar_K_Resume.pdf"
            className="mt-2 text-center px-4 py-2.5 bg-accent text-white text-sm font-semibold rounded-xl"
          >
            Download Resume
          </a>
        </div>
      )}
    </header>
  )
}
