
import { motion } from 'framer-motion'

const qualities = [
  {
    number: '01',
    title: 'Curiosity',
    description: 'Always exploring technology and learning new things.'
  },
  {
    number: '02',
    title: 'Creativity',
    description: 'Enjoy creating thoughtful and meaningful digital experiences.'
  },
  {
    number: '03',
    title: 'Growth',
    description: 'Focused on improving my skills through practice and projects.'
  }
]

export default function About() {
  return (
    <section className="inner-page">
      <p className="section-eyebrow">GET TO KNOW ME</p>

      <h1>About <span>Me.</span></h1>

      <p className="page-intro">
        Hello! I'm Bhavana B A, a Computer Science and Engineering
        student interested in software development and emerging
        technologies. I enjoy exploring new ideas, learning programming
        languages and developing projects that combine creativity
        with practical problem-solving.
      </p>

      <div className="about-grid">
        {qualities.map((item, index) => (
          <motion.article
            className="about-card"
            key={item.number}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.12 }}
          >
            <span className="about-number">{item.number}</span>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
