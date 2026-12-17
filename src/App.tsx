import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Navbar from './components/Navbar'
import ProofStrip from './components/ProofStrip'

// Sections appear in the same order as the menu: Work, Experience, Capabilities, About, Contact.
function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <ProofStrip />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
    </div>
  )
}

export default App
