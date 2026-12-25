
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Sparkles } from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'AI-POWERED WEB APPLICATION',
    title: 'Neo Skin',
    description:
      'An AI-powered skin and hair analysis platform featuring personalised routine recommendations, product analysis, a skin journal and an AI assistant.',
    technologies: ['React.js', 'TypeScript', 'HTML', 'CSS', 'AI'],
    link: 'https://github.com/bhavana153-ba/NeoSkin.git',
    featured: true
  },
  {
    number: '02',
    category: 'WEB DEVELOPMENT',
    title: 'Personal Expense Tracker',
    description:
      'A personal expense tracking website designed to help users organise expenses and understand their spending habits.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: '',
    featured: false
  }
]

export default function Projects() {
  return (
    <section className="inner-page projects-page">

      <p className="section-eyebrow">MY WORK & CREATIONS</p>

      <h1>Featured <span>Projects.</span></h1>

      <p className="page-intro">
        A selection of projects where I turn ideas into practical
        digital experiences.
      </p>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card ${project.featured ? 'featured-project' : ''}`}
            key={project.number}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.15 }}
          >

            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-icon">
                {project.featured ? <Sparkles size={19} /> : <Code2 size={19} />}
              </span>
            </div>

            <p className="project-category">{project.category}</p>

            <h2>{project.title}</h2>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            {project.link && (
              <a
                className="project-link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                View source code <ArrowUpRight size={16} />
              </a>
            )}

          </motion.article>
        ))}
      </div>

    </section>
  )
}
