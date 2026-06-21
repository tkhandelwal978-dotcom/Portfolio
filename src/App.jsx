import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import SectionFallback from './components/SectionFallback'

// Below-the-fold sections are code-split and loaded on demand.
const About = lazy(() => import('./components/About'))
const Education = lazy(() => import('./components/Education'))
const Experience = lazy(() => import('./components/Experience'))
const Skills = lazy(() => import('./components/Skills'))
const LeetCode = lazy(() => import('./components/LeetCode'))
const Projects = lazy(() => import('./components/Projects'))
const Contact = lazy(() => import('./components/ContactSection'))
const Footer = lazy(() => import('./components/Footer'))

export default function App() {
  return (
    <>
      <div className="grain-overlay" />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10 pt-20">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Education />
          <Experience />
          <Skills />
          <LeetCode />
          <Projects />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      <ScrollToTop />
    </>
  )
}
