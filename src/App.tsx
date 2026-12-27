
import { useEffect, useState } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation
} from 'react-router-dom'

import { AnimatePresence, motion } from 'framer-motion'

import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Certificates from './pages/Certificates'
import Education from './pages/Education'
import Contact from './pages/Contact'

import './App.css'

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Skills', path: '/skills' },
  { name: 'Certificates', path: '/certificates' },
  { name: 'Education', path: '/education' },
  { name: 'Contact', path: '/contact' }
]

function Loader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 3000)

    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="intro-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      <motion.span
        className="loader-small-text"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        WELCOME TO MY WORLD
      </motion.span>

      <motion.div
        className="loader-image-wrap"
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img
          src="/bhavana-banner.png"
          alt="Bhavana working on her laptop"
          className="loader-banner-image"
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
      >
        BHAVANA B A<span>.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        CREATIVE MIND. TECH ENTHUSIAST.
      </motion.p>

      {/* Horizontal loading line */}
      <div className="loader-track">
        <div className="loader-progress" />
      </div>

      <span className="loader-caption">
        PLEASE WAIT...
      </span>
    </motion.div>
  )
}

function Layout() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)

  const handleLoadingComplete = () => {
    setLoading(false)
  }

  return (
    <>
      <AnimatePresence>
        {loading && (
          <Loader onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      <div className="site-wrapper">
        <header className="site-header">
          <Link to="/" className="brand">
            Bhavzz.
          </Link>

          <nav className="navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className="header-contact">
            Let's Talk ↗
          </Link>
        </header>

        <main className="page-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/certificates" element={<Certificates />} />
                <Route path="/education" element={<Education />} />
                <Route path="/contact" element={<Contact />} />

                <Route
                  path="*"
                  element={
                    <section className="inner-page">
                      <h1>Page not found.</h1>
                      <Link to="/" className="home-primary">
                        Back to Home
                      </Link>
                    </section>
                  }
                />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="site-footer">
          <span>© 2026 Bhavana B A</span>
          <span>Designed with creativity & curiosity.</span>
        </footer>
      </div>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
