import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Education from './sections/Education'
import Certificates from './sections/Certificates'
import Skills from './sections/Skills'
import Experience from './sections/Experience'

function App() {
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
        <section id="contact" className="section">
          <h2>Contact</h2>
        </section>
      </main>
    </>
  )
}

export default App