
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Sparkles,
  ExternalLink,
  BarChart3
} from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'AI-POWERED WEB APPLICATION',
    title: 'Neo Skin',
    description:
      'An AI-powered skin analysis platform featuring personalised routine recommendations, product analysis, a skin journal and an AI assistant.',
    technologies: ['React.js', 'TypeScript', 'HTML', 'CSS', 'AI'],
    sourceLink: 'https://github.com/bhavana153-ba/NeoSkin',
    liveLink: 'https://neo-skin-wyih.vercel.app',
    featured: true
  },
  {
    number: '02',
    category: 'PERSONAL FINANCE WEB APPLICATION',
    title: 'Personal Expense Tracker',
    description:
      'An elegant personal finance dashboard to track income and expenses, monitor balance, visualise cash flow, search transactions and export financial records.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Recharts',
      'CSS',
      'LocalStorage'
    ],
    sourceLink:
      'https://github.com/bhavana153-ba/Monea-Personal-Expense-Tracker',
    liveLink: 'https://monea-dashboard-2026.vercel.app/',
    featured: false
  },
  {
    number: '03',
    category: 'DATA ANALYTICS WEB APPLICATION',
    title: 'DataMind – AI Data Analyst',
    description:
      'An interactive data analytics dashboard that allows users to upload CSV datasets, analyse numerical information, visualise trends, calculate key metrics and ask basic questions about their data.',
    technologies: [
      'React.js',
      'TypeScript',
      'Vite',
      'Recharts',
      'CSS'
    ],
    sourceLink: 'https://github.com/bhavana153-ba/DataMind',
    liveLink: 'https://data-mind-silk.vercel.app',
    featured: true
  }
]

export default function Projects() {
  return (
    <section className="inner-page projects-page">

      <p className="section-eyebrow">MY WORK & CREATIONS</p>

      <h1>
        Featured <span>Projects.</span>
      </h1>

      <p className="page-intro">
        A selection of projects where I turn ideas into practical
        digital experiences.
      </p>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card ${
              project.featured ? 'featured-project' : ''
            }`}
            key={project.number}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: index * 0.15
            }}
          >

            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-icon">
                {project.number === '03' ? (
                  <BarChart3 size={19} />
                ) : project.featured ? (
                  <Sparkles size={19} />
                ) : (
                  <Code2 size={19} />
                )}
              </span>
            </div>

            <p className="project-category">
              {project.category}
            </p>

            <h2>{project.title}</h2>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-actions">

              {project.liveLink && (
                <a
                  className="project-link"
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo <ExternalLink size={16} />
                </a>
              )}

              {project.sourceLink && (
                <a
                  className="project-link"
                  href={project.sourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source Code <ArrowUpRight size={16} />
                </a>
              )}

            </div>

          </motion.article>
        ))}
      </div>

    </section>
  )
}
