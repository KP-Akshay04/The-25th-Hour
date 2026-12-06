import Dashboard from './Dashboard.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Concept from './components/Concept.jsx'
import Dreams from './components/Dreams.jsx'
import Experience from './components/Experience.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'
import ProblemSolution from './components/ProblemSolution.jsx'

export default function App() {
  const isDashboard = window.location.pathname.startsWith('/dashboard')

  if (isDashboard) return <Dashboard />

  return (
    <>
      <a href="#concept" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-electric focus:px-3 focus:py-2 focus:text-ink">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <Concept />
        <ProblemSolution />
        <Dreams />
        <Experience />
        <HowItWorks />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
