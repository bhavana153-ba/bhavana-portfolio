
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, FileText, Download } from 'lucide-react'

export default function Home() {
  return (
    <section className="home-page">

      {/* LEFT SIDE — INTRODUCTION */}
      <div className="home-content">

        <motion.p
          className="home-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          HELLO, WELCOME TO MY PORTFOLIO
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hi, I'm <span>Bhavana B A.</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Computer Science and Engineering Student | Aspiring Developer
        </motion.h2>

        <motion.p
          className="home-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          I'm Bhavana B A, a Computer Science and Engineering
          student at VKIT, affiliated with Visvesvaraya
          Technological University (VTU). I'm passionate about
          software development, web technologies and artificial
          intelligence. I enjoy building creative projects,
          exploring new technologies and continuously improving
          my technical skills.
        </motion.p>

        <motion.div
          className="home-actions"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <a href="/projects" className="home-primary">
            Explore My Projects
            <ArrowUpRight size={17} />
          </a>

          <a href="/contact" className="home-secondary">
            Contact Me
            <ArrowUpRight size={16} />
          </a>

          <a
            href="/Bhavana_BA_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="home-secondary"
          >
            <FileText size={16} />
            View Resume
          </a>

          <a
            href="/Bhavana_BA_Resume.pdf"
            download="Bhavana_BA_Resume.pdf"
            className="home-secondary"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        <motion.div
          className="home-socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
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
        </motion.div>

      </div>

      {/* RIGHT SIDE — YOUR ILLUSTRATION */}
      <motion.div
        className="home-visual"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="/bhavana-banner.png"
          alt="Illustration of Bhavana working on her laptop"
          className="banner-illustration"
        />
      </motion.div>

      {/* BOTTOM LINK */}
      <a href="/about" className="home-scroll">
        DISCOVER MORE
        <ArrowDown size={15} />
      </a>

    </section>
  )
}
