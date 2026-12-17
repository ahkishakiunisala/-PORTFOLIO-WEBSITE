import Button from '../components/Button'
import { profile } from '../data/profile'
import './Contact.css'

function Contact() {
  return (
    <section id="contact" className="section contact">
      <h2>Contact</h2>
      <p className="contact__intro">
        I&rsquo;m open to opportunities, collaboration, and conversations
        about IT. Feel free to reach out.
      </p>

      <div className="contact__actions">
        <Button href={`mailto:${profile.email}`}>Email Me</Button>
        <Button href={profile.linkedin} variant="outline" external>
          LinkedIn
        </Button>
        <Button href={profile.github} variant="outline" external>
          GitHub
        </Button>
      </div>
    </section>
  )
}

export default Contact