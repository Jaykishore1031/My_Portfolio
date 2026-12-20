const skillGroups = [
  {
    category: 'Frontend Core',
    emoji: '⚛️',
    gradient: 'from-indigo-500/20 to-violet-500/10',
    border: 'hover:border-indigo-500/40',
    accent: 'text-indigo-400',
    skills: ['React.js', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    category: 'UI Frameworks',
    emoji: '🎨',
    gradient: 'from-teal-500/20 to-emerald-500/10',
    border: 'hover:border-teal-500/40',
    accent: 'text-teal-400',
    skills: ['Tailwind CSS', 'Ant Design', 'Material-UI', 'Bootstrap'],
  },
  {
    category: 'State & Data',
    emoji: '🔄',
    gradient: 'from-violet-500/20 to-purple-500/10',
    border: 'hover:border-violet-500/40',
    accent: 'text-violet-400',
    skills: ['Redux Toolkit', 'Context API', 'Axios', 'Fetch API', 'RESTful APIs'],
  },
  {
    category: 'Build & Version',
    emoji: '🛠️',
    gradient: 'from-orange-500/20 to-amber-500/10',
    border: 'hover:border-orange-500/40',
    accent: 'text-orange-400',
    skills: ['Git', 'GitHub', 'Bitbucket', 'Vite', 'Webpack', 'NPM / Yarn'],
  },
  {
    category: 'Testing & CI/CD',
    emoji: '🧪',
    gradient: 'from-rose-500/20 to-pink-500/10',
    border: 'hover:border-rose-500/40',
    accent: 'text-rose-400',
    skills: ['Postman', 'Jenkins', 'Chrome DevTools', 'JIRA', 'Asana'],
  },
  {
    category: 'Backend & DB',
    emoji: '🗄️',
    gradient: 'from-sky-500/20 to-cyan-500/10',
    border: 'hover:border-sky-500/40',
    accent: 'text-sky-400',
    skills: ['Node.js', 'MongoDB', 'C#', 'Netlify'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-accent-light font-mono text-sm font-medium mb-2" data-aos="fade-up">
          What I work with
        </p>
        <h2 className="section-heading" data-aos="fade-up" data-aos-delay="100">
          Technical Skills
        </h2>
        <p className="section-subheading" data-aos="fade-up" data-aos-delay="150">
          Technologies I use daily to build scalable, maintainable web applications.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <div
              key={group.category}
              className={`relative rounded-2xl p-6 bg-gradient-to-br ${group.gradient} border border-slate-700/40 ${group.border} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group overflow-hidden`}
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              {/* Background glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/[0.02] to-transparent" />

              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{group.emoji}</span>
                <h3 className={`font-bold text-sm tracking-wide uppercase ${group.accent}`}>
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900/60 text-slate-300 border border-slate-700/50 hover:border-slate-500/60 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
