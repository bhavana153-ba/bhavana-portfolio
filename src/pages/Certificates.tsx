
import { motion } from 'framer-motion'
import { Award, ArrowUpRight } from 'lucide-react'

const certificates = [
  {
    number: '01',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'November 2025',
    category: 'ARTIFICIAL INTELLIGENCE'
  },
  {
    number: '02',
    title: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    date: '2025',
    category: 'ARTIFICIAL INTELLIGENCE'
  },
  {
    number: '03',
    title: 'Basics of Data Science',
    issuer: 'UniAthena',
    date: '15 August 2025',
    category: 'DATA SCIENCE'
  },
  {
    number: '04',
    title: 'Cyber Security Awareness Quiz',
    issuer: 'VKIT – Department of CSE',
    date: '28 October 2025',
    category: 'CYBER SECURITY',
    note: 'Certificate of Appreciation'
  }
]

export default function Certificates() {
  return (
    <section className="inner-page certificates-page">

      <p className="section-eyebrow">ACHIEVEMENTS & LEARNING</p>

      <h1>My <span>Certificates.</span></h1>

      <p className="page-intro">
        Every certificate represents a new skill, an opportunity
        to learn and another step in my professional journey.
      </p>

      <div className="certificate-grid">
        {certificates.map((certificate, index) => (
          <motion.article
            className="certificate-card"
            key={certificate.number}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.12 }}
          >

            <div className="certificate-top">
              <div className="certificate-icon">
                <Award size={22} />
              </div>

              <span className="certificate-number">
                CERTIFICATE {certificate.number}
              </span>
            </div>

            <p className="certificate-category">
              {certificate.category}
            </p>

            <h2>{certificate.title}</h2>

            <p className="certificate-issuer">
              {certificate.issuer}
            </p>

            <div className="certificate-bottom">
              <span>{certificate.date}</span>

              {certificate.note && (
                <span className="certificate-note">
                  {certificate.note}
                </span>
              )}
            </div>

          </motion.article>
        ))}
      </div>

    </section>
  )
}
