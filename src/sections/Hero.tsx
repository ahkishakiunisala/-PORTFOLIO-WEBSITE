import Button from '../components/Button'
import { profile } from '../data/profile'
import './Hero.css'

function Hero() {
  return (
    <section id="home" className="section hero">
      <img
        className="hero__photo"
        src={profile.photo}
        alt={profile.photoAlt}
        width={220}
        height={220}
      />
      <h1 className="hero__name">{profile.name}</h1>
      <p className="hero__title">{profile.title}</p>
      <p className="hero__intro">{profile.tagline}</p>

      <div className="hero__actions">
        <Button href="#about">About Me</Button>
        <Button href="#contact" variant="outline">
          Contact Me
        </Button>
      </div>

      <ul className="hero__links">
        <li>
          <a href={`mailto:${profile.email}`}>Email</a>
        </li>
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
      </ul>
    </section>
  )
}

export default Hero