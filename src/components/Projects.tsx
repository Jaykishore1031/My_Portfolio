import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'N-Collect',
    subtitle: 'Enterprise Debt Collection Platform',
    company: 'Novac Technology Solutions',
    description:
      'Enterprise-grade debt collection platform with configurable Form Builder, Entity Builder, Rule Engine, and Scheduler Engine. Architected modular React components for complex loan-management workflows.',
    stack: ['React.js', 'TypeScript', 'Redux Toolkit', 'Ant Design', 'Tailwind CSS', 'Axios'],
    features: ['Form Builder', 'Rule Engine', 'Scheduler Engine', 'Entity Builder'],
    gradient: 'from-indigo-600 via-violet-600 to-purple-700',
    size: 'lg',
  },
  {
    title: 'B-One HRMS',
    subtitle: 'Human Resource Management System',
    company: 'Balbhas Business Sysnomics',
    description:
      'Comprehensive HRMS with responsive employee management screens, real-time API integration, and robust form validation for data-entry workflows.',
    stack: ['React.js', 'Ant Design', 'CSS', 'RESTful APIs'],
    features: ['Employee Mgmt', 'Form Validation', 'Auth Flows'],
    gradient: 'from-teal-600 via-emerald-600 to-green-700',
    size: 'sm',
  },
  {
    title: 'VATE',
    subtitle: 'Trading Platform',
    company: 'Axess Technology',
    description:
      'Responsive trading platform with interactive UI, Google Sheets API integration, webhook workflows, and cross-browser compatibility.',
    stack: ['React.js', 'JavaScript', 'Bootstrap', 'Axios', 'Google Sheets API'],
    features: ['Google Sheets API', 'Webhooks', 'Cross-browser'],
    gradient: 'from-orange-600 via-amber-600 to-yellow-600',
    size: 'sm',
  },
  {
    title: 'Axess Technology',
    subtitle: 'Business Web Platform',
    company: 'Axess Technology',
    description:
      'Business web platform with React Router navigation, Context API state management, and RESTful API integration for contact-form and data workflows.',
    stack: ['React.js', 'Bootstrap', 'Context API', 'React Router', 'Axios'],
    features: ['React Router', 'Context API', 'API Integration'],
    gradient: 'from-sky-600 via-cyan-600 to-blue-700',
    size: 'lg',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-accent-light font-mono text-sm font-medium mb-2" data-aos="fade-up">
          What I've built
        </p>
        <h2 className="section-heading" data-aos="fade-up" data-aos-delay="100">
          Projects
        </h2>
        <p className="section-subheading" data-aos="fade-up" data-aos-delay="150">
          Enterprise and commercial applications I've owned and delivered professionally.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="group relative rounded-2xl overflow-hidden bg-navy-800 border border-slate-700/40 hover:border-slate-600/60 transition-all duration-400 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30 flex flex-col"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              {/* Gradient header bar */}
              <div className={`h-28 bg-gradient-to-br ${project.gradient} relative overflow-hidden flex-shrink-0`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent)]" />
                {/* Grid pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:24px_24px]" />
                <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                  <div>
                    <h3 className="text-white font-extrabold text-xl drop-shadow">{project.title}</h3>
                    <p className="text-white/70 text-xs font-medium">{project.subtitle}</p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-white/50 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                  />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-slate-500 text-xs font-mono mb-3">{project.company}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.features.map((f) => (
                    <span
                      key={f}
                      className="px-2.5 py-1 text-xs rounded-lg bg-slate-900/80 text-slate-300 border border-slate-700/60 font-medium"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-700/40">
                  {project.stack.map((s) => (
                    <span key={s} className="tag">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
