import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <main className="main">
        <section id="home" className="section">
          <h1>Ahkisha Mikelle Kiunisala</h1>
          <p>Information Technology Student</p>
        </section>
        <section id="about" className="section">
          <h2>About Me</h2>
        </section>
        <section id="education" className="section">
          <h2>Education</h2>
        </section>
        <section id="certificates" className="section">
          <h2>Certificates</h2>
        </section>
        <section id="skills" className="section">
          <h2>Technical Skills</h2>
        </section>
        <section id="experience" className="section">
          <h2>Experience</h2>
        </section>
        <section id="contact" className="section">
          <h2>Contact</h2>
        </section>
      </main>
    </>
  )
}

export default App