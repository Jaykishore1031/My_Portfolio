import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 py-10 mt-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-mono font-bold text-lg">
              <span className="gradient-text">JK</span>
              <span className="text-slate-600">.</span>
            </p>
            <p className="text-slate-500 text-xs mt-1">Frontend Developer · Chennai, India</p>
          </div>

          <div className="flex items-center gap-3">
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
                className="w-9 h-9 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-center justify-center text-slate-500 hover:text-accent-light hover:border-accent/40 transition-all duration-200"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>

          <p className="text-slate-600 text-xs font-mono">
            © {new Date().getFullYear()} Jayakumar K. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
