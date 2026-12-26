
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, ExternalLink, X } from 'lucide-react'

const certificates = [
  {
    number: '01',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'November 2025',
    category: 'ARTIFICIAL INTELLIGENCE',
    image: '/ai%20fundamental.jpeg'
  },
  {
    number: '02',
    title: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    date: '2025',
    category: 'ARTIFICIAL INTELLIGENCE',
    image: '/ai%20passport.jpeg'
  },
  {
    number: '03',
    title: 'Basics of Data Science',
    issuer: 'UniAthena',
    date: '15 August 2025',
    category: 'DATA SCIENCE',
    image: '/data%20science.jpeg'
  },
  {
    number: '04',
    title: 'Cyber Security Awareness Quiz',
    issuer: 'VKIT – Department of CSE',
    date: '28 October 2025',
    category: 'CYBER SECURITY',
    note: 'Certificate of Appreciation',
    image: '/cyber.jpeg'
  },
  {
    number: '05',
    title: 'Java Course - Mastering the Fundamentals',
    issuer: 'Scaler Topics',
    date: '26 December 2026',
    category: 'JAVA PROGRAMMING',
    image: '/java.png'
  }
]

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<typeof certificates[number] | null>(null)

  return (
    <section className="inner-page certificates-page">

      <p className="section-eyebrow">ACHIEVEMENTS & LEARNING</p>

      <h1>
        My <span>Certificates.</span>
      </h1>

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

            <button
              type="button"
              className="project-link"
              onClick={() => setSelectedCertificate(certificate)}
            >
              View Certificate <ExternalLink size={16} />
            </button>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="certificate-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
          >
            <motion.div
              className="certificate-modal"
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="certificate-modal-header">
                <div>
                  <h2>{selectedCertificate.title}</h2>
                  <p>{selectedCertificate.issuer}</p>
                </div>

                <button
                  type="button"
                  className="certificate-close"
                  aria-label="Close certificate"
                  onClick={() => setSelectedCertificate(null)}
                >
                  <X size={22} />
                </button>
              </div>

              <img
                src={selectedCertificate.image}
                alt={`${selectedCertificate.title} certificate`}
                onError={e => {
                  e.currentTarget.alt = 'Certificate image could not be loaded.'
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  )
}
