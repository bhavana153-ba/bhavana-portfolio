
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
    <section className="inner-page about-page">

      <p className="section-eyebrow">A LITTLE INTRODUCTION</p>

      <div className="about-hero">

        <motion.div
          className="about-photo-wrap"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="/bhavana.jpg"
            alt="Bhavana B A"
            className="about-photo"
          />

          <span className="about-photo-caption">
            THE PERSON BEHIND BHAVZZ
          </span>
        </motion.div>

        <motion.div
          className="about-intro-content"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <span className="about-small-label">
            HELLO, I'M
          </span>

          <h1>
            Bhavana <span>B A.</span>
          </h1>

          <p className="about-role">
            Computer Science & Engineering Student
          </p>

          <div className="about-divider" />

          <p className="about-description">
            I'm a Computer Science and Engineering student
            interested in software development and emerging
            technologies.

            <br /><br />

            I enjoy exploring new ideas, learning programming
            languages and developing projects that combine
            creativity with practical problem-solving.
          </p>

          <p className="about-location">
            BENGALURU, INDIA
          </p>
        </motion.div>

      </div>

      <div className="about-qualities-heading">
        <span>WHAT DEFINES ME</span>
        <h2>Beyond the code.</h2>
      </div>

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
