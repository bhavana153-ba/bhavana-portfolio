
import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Programming Languages',
    number: '01',
    skills: ['C', 'C++', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Web Development',
    number: '02',
    skills: ['HTML', 'CSS', 'React.js'],
  },
  {
    title: 'Database',
    number: '03',
    skills: ['SQL'],
  },
  {
    title: 'Tools & Technologies',
    number: '04',
    skills: ['Git', 'GitHub', 'VS Code', 'Excel', 'Linux', 'RHEL'],
  },
]

export default function Skills() {
  return (
    <section className="inner-page skills-page">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="section-eyebrow">WHAT I KNOW</p>

        <h1>
          My <span>Skills.</span>
        </h1>

        <p className="page-description">
          Technologies and tools I've learned and practised
          through coursework and projects.
        </p>
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-card"
            key={group.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <div className="skill-card-heading">
              <span className="skill-number">{group.number}</span>
              <h2>{group.title}</h2>
            </div>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  )
}
