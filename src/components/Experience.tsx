import { MapPin, Calendar, ChevronRight } from 'lucide-react'

const experiences = [
  {
    role: 'Senior Software Engineer',
    company: 'Novac Technology Solutions',
    location: 'Chennai',
    period: 'Jul 2025 – Present',
    current: true,
    project: 'N-Collect',
    projectDesc: 'Framework-based Debt Collection Platform',
    color: 'from-accent to-violet-500',
    borderColor: 'border-accent/30',
    dotColor: 'bg-accent',
    stack: ['React.js', 'TypeScript', 'Redux Toolkit', 'Ant Design', 'Tailwind CSS', 'Axios'],
    points: [
      'Built modular, reusable React components for enterprise debt collection workflows with TypeScript.',
      'Managed complex UI state across modules using Redux Toolkit for predictable data flow.',
      'Integrated RESTful APIs via Axios for loan data retrieval, updates, and auth flows.',
      'Delivered configurable screens for Form Builder, Entity Builder, Rule Engine & Scheduler Engine.',
      'Implemented robust form validation and API error handling to improve workflow reliability.',
    ],
  },
  {
    role: 'Executive Software Developer',
    company: 'Balbhas Business Sysnomics',
    location: 'Chennai',
    period: 'Jun 2025 – Jul 2025',
    current: false,
    project: 'B-One',
    projectDesc: 'Human Resource Management System',
    color: 'from-teal-accent to-emerald-500',
    borderColor: 'border-teal-accent/30',
    dotColor: 'bg-teal-accent',
    stack: ['React.js', 'Ant Design', 'CSS', 'RESTful APIs'],
    points: [
      'Developed responsive HRMS screens for employee data management and record workflows.',
      'Built reusable components for data-entry forms and record management with consistent UI behavior.',
      'Integrated RESTful APIs to fetch and display employee records in real time.',
      'Handled form validation, state management, and API error scenarios end-to-end.',
    ],
  },
  {
    role: 'Junior Software Developer',
    company: 'Axess Technology',
    location: 'Chennai',
    period: 'Jan 2023 – Jun 2025',
    current: false,
    project: 'VATE & Axess Technology Platform',
    projectDesc: 'Trading Platform & Business Web Platform',
    color: 'from-orange-500 to-amber-400',
    borderColor: 'border-orange-500/30',
    dotColor: 'bg-orange-400',
    stack: ['React.js', 'JavaScript', 'Bootstrap', 'Context API', 'React Router', 'Axios', 'Git'],
    points: [
      'Built responsive trading platform UIs with React.js, Bootstrap, and cross-browser compatibility.',
      'Integrated Google Sheets API and webhooks for contact-form data submission workflows.',
      'Implemented React Router navigation and Context API state management for the business platform.',
      'Connected frontend workflows to backend services via RESTful APIs using Axios.',
      'Collaborated in Agile ceremonies and managed source code with Git and GitHub.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/30 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative">
        <p className="text-accent-light font-mono text-sm font-medium mb-2" data-aos="fade-up">
          Where I've worked
        </p>
        <h2 className="section-heading" data-aos="fade-up" data-aos-delay="100">
          Experience
        </h2>
        <p className="section-subheading" data-aos="fade-up" data-aos-delay="150">
          3.5+ years delivering production-grade frontend across enterprise platforms.
        </p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-slate-700/40 to-transparent hidden md:block" />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="relative md:pl-20"
                data-aos="fade-up"
                data-aos-delay={i * 120}
              >
                {/* Timeline dot */}
                <div className={`absolute left-6 top-8 -translate-x-1/2 hidden md:flex items-center justify-center w-5 h-5 rounded-full border-2 border-slate-700 bg-navy-950`}>
                  <span className={`w-2.5 h-2.5 rounded-full ${exp.dotColor} ${exp.current ? 'animate-pulse' : ''}`} />
                </div>

                <div className={`rounded-2xl bg-navy-800 border ${exp.borderColor} border-opacity-40 overflow-hidden hover:shadow-2xl hover:shadow-accent/5 transition-all duration-300 hover:-translate-y-0.5`}>
                  {/* Card header */}
                  <div className={`h-1 w-full bg-gradient-to-r ${exp.color}`} />

                  <div className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                          {exp.current && (
                            <span className="px-2.5 py-0.5 text-xs font-semibold bg-teal-accent/10 text-teal-accent border border-teal-accent/25 rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span className="text-accent-light font-semibold">{exp.company}</span>
                          <span className="flex items-center gap-1 text-slate-500 text-xs">
                            <MapPin size={11} /> {exp.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs font-mono bg-slate-800/60 px-3 py-1.5 rounded-lg whitespace-nowrap self-start">
                        <Calendar size={11} />
                        {exp.period}
                      </div>
                    </div>

                    {/* Project badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-700/50 mb-5">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.color}`} />
                      <span className="text-slate-300 text-xs font-semibold">{exp.project}</span>
                      <span className="text-slate-500 text-xs">— {exp.projectDesc}</span>
                    </div>

                    <ul className="space-y-2.5 mb-5">
                      {exp.points.map((pt, j) => (
                        <li key={j} className="flex gap-2.5 text-slate-400 text-sm leading-relaxed">
                          <ChevronRight size={14} className="text-accent/50 flex-shrink-0 mt-0.5" />
                          {pt}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-700/40">
                      {exp.stack.map((s) => (
                        <span key={s} className="tag">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
