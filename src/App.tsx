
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
import Education from './pages/Education.tsx'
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

function Layout() {
  const location = useLocation()

  return (
    <div className="site-wrapper">

      {/* Navigation Bar */}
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

      {/* Page Content */}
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

      {/* Footer */}
      <footer className="site-footer">
        <span>© 2026 Bhavana B A</span>
        <span>Designed with creativity & curiosity.</span>
      </footer>

    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
