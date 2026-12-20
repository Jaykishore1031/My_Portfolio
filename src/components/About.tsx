import { Code2, Layers, Zap, GraduationCap } from 'lucide-react'

const stats = [
  { value: '3.5+', label: 'Years Experience', icon: Zap, color: 'text-accent-light' },
  { value: '4+', label: 'Projects Delivered', icon: Layers, color: 'text-teal-accent' },
  { value: '10+', label: 'Tech Stack', icon: Code2, color: 'text-violet-400' },
]

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/40 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <p className="text-accent-light font-mono text-sm font-medium mb-2" data-aos="fade-up">
              Get to know me
            </p>
            <h2 className="section-heading" data-aos="fade-up" data-aos-delay="100">
              About Me
            </h2>

            <div className="space-y-4 text-slate-400 text-base leading-relaxed" data-aos="fade-up" data-aos-delay="200">
              <p>
                I'm a <span className="text-slate-200 font-medium">Frontend Developer</span> based in Chennai with 3.5+ years of hands-on experience building enterprise-grade web applications. I specialize in translating complex business requirements into clean, performant, and accessible user interfaces.
              </p>
              <p>
                My core expertise lies in <span className="text-slate-200 font-medium">React.js</span> and <span className="text-slate-200 font-medium">TypeScript</span>, with deep experience in state management using <span className="text-slate-200 font-medium">Redux Toolkit</span>, building reusable component libraries, and integrating RESTful APIs seamlessly into frontend workflows.
              </p>
              <p>
                I've contributed to enterprise platforms like <span className="text-slate-200 font-medium">N-Collect</span> (debt collection), <span className="text-slate-200 font-medium">B-One</span> (HRMS), and <span className="text-slate-200 font-medium">VATE</span> (trading), where I owned end-to-end frontend delivery — from architecture decisions to production deployment.
              </p>
            </div>

            {/* Education */}
            <div
              className="mt-8 flex items-start gap-4 p-4 rounded-2xl bg-navy-800/60 border border-slate-700/40"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap size={18} className="text-accent-light" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Bachelor of Computer Application (BCA)</p>
                <p className="text-slate-400 text-xs mt-0.5">Annamalai University · 2022</p>
              </div>
            </div>
          </div>

          {/* Right — Stats */}
          <div className="flex flex-col gap-5" data-aos="fade-left" data-aos-delay="200">
            {stats.map(({ value, label, icon: Icon, color }, i) => (
              <div
                key={label}
                className="card flex items-center gap-6 hover:shadow-lg hover:shadow-accent/5 group"
                data-aos="fade-left"
                data-aos-delay={200 + i * 100}
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center flex-shrink-0 group-hover:border-accent/30 transition-colors">
                  <Icon size={22} className={color} />
                </div>
                <div>
                  <p className={`text-4xl font-extrabold ${color}`}>{value}</p>
                  <p className="text-slate-400 text-sm mt-0.5">{label}</p>
                </div>
              </div>
            ))}

            {/* Code snippet decoration */}
            <div
              className="card font-mono text-xs leading-6 text-slate-500 select-none"
              data-aos="fade-left"
              data-aos-delay="500"
            >
              <span className="text-slate-600">{'// '}</span>
              <span className="text-violet-400">const</span>{' '}
              <span className="text-teal-accent">developer</span>{' '}
              <span className="text-slate-400">=</span>{' '}
              <span className="text-slate-400">{'{'}</span>
              <br />
              <span className="pl-4 text-accent-light">name</span>
              <span className="text-slate-400">: </span>
              <span className="text-amber-400">"Jayakumar K"</span>
              <span className="text-slate-400">,</span>
              <br />
              <span className="pl-4 text-accent-light">role</span>
              <span className="text-slate-400">: </span>
              <span className="text-amber-400">"Frontend Developer"</span>
              <span className="text-slate-400">,</span>
              <br />
              <span className="pl-4 text-accent-light">passion</span>
              <span className="text-slate-400">: </span>
              <span className="text-amber-400">"Clean UI & DX"</span>
              <br />
              <span className="text-slate-400">{'}'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
