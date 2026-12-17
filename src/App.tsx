import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Education from './sections/Education'
import Certificates from './sections/Certificates'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import { useReveal } from './hooks/useReveal'
function App() {
   useReveal()
  return (
    <>
      <Navbar />
      <main className="main">
        <Hero />
        <About />
        <Education />
        <Certificates />
        <Skills />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </>
  )
}

export default App