
import { Mail, ArrowUpRight } from 'lucide-react'

export default function Contact() {
  return (
    <section className="inner-page contact-page">
      <p className="section-eyebrow">HAVE AN IDEA?</p>

      <h1>Let's <span>Connect.</span></h1>

      <p className="page-intro">
        I'm always happy to connect, learn and explore
        interesting opportunities. Feel free to reach out!
      </p>

      <div className="contact-card">
        <p className="contact-label">EMAIL ME</p>

        <a
          className="email-link"
          href="mailto:bhavanag153@gmail.com"
        >
          <Mail size={18} />
          bhavanag153@gmail.com
          <ArrowUpRight size={16} />
        </a>

        <div className="contact-links">
          <a
            href="https://github.com/bhavana153-ba"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/bhavana-b-a-21a95a37a/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  )
}
