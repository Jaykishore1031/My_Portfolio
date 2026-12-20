import { useEffect, useState } from 'react'
import { Github, Linkedin, Mail, ArrowDown, Download } from 'lucide-react'
import profilePhoto from '../assets/JK Image.jpeg'

const roles = ['Frontend Developer','UI Engineer']

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.12),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.025)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/5 w-56 h-56 bg-teal-accent/8 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: '3s' }} />

      <div className="relative max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Text */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-400 text-xs font-mono mb-8"
              data-aos="fade-down"
            >
              <span className="text-accent-light">{'<'}</span>
              Frontend Developer
              <span className="text-accent-light">{'/>'}</span>
            </div>

            <h1
              className="text-5xl sm:text-6xl font-extrabold text-white leading-[1.1] mb-5"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Hi, I'm{' '}
              <span className="relative">
                <span className="gradient-text">Jayakumar K</span>
                <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none">
                  <path d="M0 3 Q50 0 100 3 Q150 6 200 3" stroke="url(#ul)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <defs>
                    <linearGradient id="ul" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#818cf8" />
                      <stop offset="1" stopColor="#14b8a6" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <div
              className="flex items-center gap-3 mb-6 h-9"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <span className="text-xl sm:text-2xl font-semibold text-slate-300">
                {displayed}
                <span className="inline-block w-0.5 h-6 bg-accent-light ml-0.5 animate-pulse align-middle" />
              </span>
            </div>

            <p
              className="text-slate-400 text-base sm:text-lg leading-relaxed mb-10 max-w-lg"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              Crafting high-performance, pixel-perfect web experiences with{' '}
              <span className="text-slate-200 font-medium">React.js</span>,{' '}
              <span className="text-slate-200 font-medium">TypeScript</span> &{' '}
              <span className="text-slate-200 font-medium">Redux Toolkit</span> — turning complex
              requirements into clean, maintainable frontends.
            </p>

            <div
              className="flex flex-wrap gap-4 mb-10"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                <Mail size={15} />
                Hire Me
              </button>
              <a href="/Jayakumar_K_Resume.pdf" download="Jayakumar_K_Resume.pdf" className="btn-outline">
                <Download size={15} />
                Download CV
              </a>
            </div>

            <div
              className="flex items-center gap-6"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <div className="flex items-center gap-4">
                {[
                  { href: 'mailto:jaitham619@gmail.com', icon: Mail, label: 'Email' },
                  { href: 'https://github.com/Jaykishore1031', icon: Github, label: 'GitHub' },
                  { href: 'https://www.linkedin.com/in/jaya-kumar-k-aa30a7172/', icon: Linkedin, label: 'LinkedIn' },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/60 flex items-center justify-center text-slate-400 hover:text-accent-light hover:border-accent/50 hover:bg-accent/10 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-slate-700 to-transparent" />
              <span className="text-slate-600 text-xs font-mono">3.5+ yrs exp</span>
            </div>
          </div>

          {/* Right — Photo */}
          <div
            className="flex justify-center lg:justify-end"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/30 via-transparent to-teal-accent/20 blur-2xl scale-110" />
              <div className="absolute -inset-3 rounded-full border border-accent/15 animate-spin" style={{ animationDuration: '20s' }} />
              <div className="absolute -inset-6 rounded-full border border-teal-accent/10 animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />

              {/* Photo frame */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-slate-700/60 shadow-2xl shadow-accent/20">
                <img
                  src={profilePhoto}
                  alt="Jayakumar K"
                  style={{
                    width: '100%',
                    height: '200%',
                    objectFit: 'cover',
                    objectPosition: '50% 0%',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                  }}
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 via-transparent to-transparent" />
              </div>

              {/* Floating stat cards */}
              <div className="absolute -left-8 top-1/4 bg-navy-800 border border-slate-700/60 rounded-2xl px-4 py-3 shadow-xl backdrop-blur-sm">
                <p className="text-2xl font-extrabold gradient-text">3.5+</p>
                <p className="text-slate-400 text-xs">Years Exp.</p>
              </div>
              <div className="absolute -right-6 bottom-1/4 bg-navy-800 border border-slate-700/60 rounded-2xl px-4 py-3 shadow-xl backdrop-blur-sm">
                <p className="text-2xl font-extrabold text-teal-accent">4+</p>
                <p className="text-slate-400 text-xs">Projects</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <button
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 hover:text-accent-light transition-colors group"
          aria-label="Scroll down"
        >
          <span className="text-xs font-mono tracking-widest uppercase">scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </button>
      </div>
    </section>
  )
}
