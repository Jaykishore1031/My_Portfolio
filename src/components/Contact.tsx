import { useState, FormEvent } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Github, Linkedin } from 'lucide-react'

// Form posts to the live Render backend by default; the GitHub Pages build
// passes the same URL explicitly via VITE_API_URL (see deploy.yml). No secrets
// live here - this is the public API endpoint only.
const API_URL = import.meta.env.VITE_API_URL || 'https://my-portfolio-30jp.onrender.com/api/contact'

type Status = 'idle' | 'loading' | 'success' | 'error'
interface FormState { name: string; email: string; subject: string; message: string }

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'loading') return // block duplicate submissions
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setErrorMsg(data.message || 'Something went wrong.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Unable to connect. Please email me directly.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/40 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative">
        <p className="text-accent-light font-mono text-sm font-medium mb-2" data-aos="fade-up">
          Let's connect
        </p>
        <h2 className="section-heading" data-aos="fade-up" data-aos-delay="100">
          Get in Touch
        </h2>
        <p className="section-subheading" data-aos="fade-up" data-aos-delay="150">
          Have an opportunity or project in mind? I'd love to hear from you.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Info panel */}
          <div className="lg:col-span-2 flex flex-col gap-5" data-aos="fade-right" data-aos-delay="200">
            <div className="rounded-2xl bg-navy-800 border border-slate-700/40 p-6">
              <h3 className="text-white font-bold mb-6 text-lg">Contact Details</h3>
              <div className="flex flex-col gap-5">
                {[
                  { icon: Mail,  label: 'Email',    value: 'jaitham619@gmail.com', href: 'mailto:jaitham619@gmail.com' },
                  { icon: Phone, label: 'Phone',    value: '+91-9629656695',        href: 'tel:+919629656695' },
                  { icon: MapPin,label: 'Location', value: 'Chennai, Tamil Nadu',   href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-accent-light" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="text-slate-200 text-sm font-medium hover:text-accent-light transition-colors">
                          {value}
                        </a>
                      ) : (
                        <p className="text-slate-200 text-sm font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-navy-800 border border-slate-700/40 p-6">
              <p className="text-slate-500 text-xs font-mono mb-4 uppercase tracking-wider">Find me on</p>
              <div className="flex gap-3">
                {[
                  { href: 'https://github.com/Jaykishore1031', icon: Github, label: 'GitHub' },
                  { href: 'https://www.linkedin.com/in/jaya-kumar-k-aa30a7172/', icon: Linkedin, label: 'LinkedIn' },
                  { href: 'mailto:jaitham619@gmail.com', icon: Mail, label: 'Email' },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-accent-light hover:border-accent/40 hover:bg-accent/10 transition-all duration-200 text-xs font-medium"
                  >
                    <Icon size={14} />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-accent/10 to-teal-accent/5 border border-accent/20 p-6">
              <p className="text-slate-300 text-sm leading-relaxed">
                Currently a{' '}
                <span className="text-white font-semibold">Senior Software Engineer</span> at Novac
                Technology Solutions, building enterprise frontend solutions.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3" data-aos="fade-left" data-aos-delay="200">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-navy-800 border border-slate-700/40 p-6 sm:p-8 flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider">Name</label>
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    required placeholder="Your full name" className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider">Email</label>
                  <input
                    name="email" type="email" value={form.email} onChange={handleChange}
                    required placeholder="your@email.com" className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider">Subject</label>
                <input
                  name="subject" value={form.subject} onChange={handleChange}
                  required placeholder="Job opportunity / Project / Collaboration" className="input-field"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider">Message</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  required rows={5} placeholder="Tell me more about the opportunity..."
                  className="input-field resize-none"
                />
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-2.5 text-teal-400 text-sm bg-teal-500/10 border border-teal-500/20 rounded-xl px-4 py-3">
                  <CheckCircle size={16} />
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2.5 text-rose-400 text-sm bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3">
                  <AlertCircle size={16} />
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {status === 'loading' ? (
                  <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                ) : (
                  <><Send size={15} /> Send Message</>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
