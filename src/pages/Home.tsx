
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowDown,
  FileText,
  Download,
  Code2,
  BriefcaseBusiness,
  Sparkles
} from 'lucide-react'

export default function Home() {
  return (
    <section className="home-page home-editorial">

      {/* TOP LABEL */}
      <motion.div
        className="home-edition-label"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className="home-live-dot" />
        PORTFOLIO · 2026
        <span className="home-label-line" />
        BENGALURU, INDIA
      </motion.div>

      <div className="home-editorial-layout">

        {/* LEFT SIDE — INTRODUCTION */}
        <div className="home-editorial-main">

          <motion.p
            className="home-eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            HELLO THERE, I'M
          </motion.p>

          <motion.h1
            className="home-editorial-title"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Bhavana <span>B A.</span>
          </motion.h1>

          <motion.div
            className="home-role-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            <Sparkles size={17} />
            <span>COMPUTER SCIENCE & ENGINEERING STUDENT</span>
          </motion.div>

          <motion.p
            className="home-description"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            Curious mind. Creative thinker. Aspiring developer.

            I'm passionate about software development, web
            technologies and artificial intelligence. I enjoy
            turning ideas into practical digital experiences,
            exploring new technologies and growing with every
            project I build.
          </motion.p>

          {/* CREATIVE ACTION BUTTONS */}
          <motion.div
            className="home-editorial-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <a href="/projects" className="home-discover-button">
              <span>Explore my work</span>
              <span className="home-button-icon">
                <ArrowUpRight size={19} />
              </span>
            </a>

            <a href="/about" className="home-about-link">
              Get to know me
              <ArrowUpRight size={15} />
            </a>
          </motion.div>

          {/* SOCIAL LINKS */}
          <motion.div
            className="home-editorial-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
          >
            <a
              href="https://github.com/bhavana153-ba"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={17} />
              GitHub
              <ArrowUpRight size={13} />
            </a>

            <a
              href="https://www.linkedin.com/in/bhavana-b-a-21a95a37a/"
              target="_blank"
              rel="noreferrer"
            >
              <BriefcaseBusiness size={17} />
              LinkedIn
              <ArrowUpRight size={13} />
            </a>
          </motion.div>

        </div>

        {/* RIGHT SIDE — ILLUSTRATION AND CREATIVE PANEL */}
        <motion.aside
          className="home-editorial-side"
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >

          <div className="home-side-top">
            <span>01 — A LITTLE ABOUT MY JOURNEY</span>
            <span>✳</span>
          </div>

          {/* YOUR ORIGINAL BANNER IMAGE */}
          <div className="home-banner-frame">
            <img
              src="/bhavana-banner.png"
              alt="Illustration of Bhavana working on her laptop"
              className="home-banner-image"
            />
          </div>

          <div className="home-side-statement">
            <span className="home-side-small">CURRENTLY</span>

            <h2>
              Learning.
              <br />
              Building.
              <br />
              <em>Becoming.</em>
            </h2>
          </div>

          <div className="home-side-bottom">
            <div>
              <span className="home-side-small">FOCUS AREAS</span>
              <p>Development · AI · Technology</p>
            </div>

            <span className="home-side-number">01/03</span>
          </div>

        </motion.aside>

      </div>

      {/* BOTTOM RESUME LINKS */}
      <motion.div
        className="home-bottom-strip"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >

        <div className="home-resume-actions">

          <a
            href="/Bhavana_BA_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={16} />
            View Resume
            <ArrowUpRight size={14} />
          </a>

          <a
            href="/Bhavana_BA_Resume.pdf"
            download="Bhavana_BA_Resume.pdf"
          >
            <Download size={16} />
            Download CV
          </a>

        </div>

        <a href="/about" className="home-next-section">
          SCROLL TO DISCOVER
          <ArrowDown size={15} />
        </a>

      </motion.div>

    </section>
  )
}
