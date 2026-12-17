import { experiences } from '../data/experience'
import './Experience.css'

function Experience() {
  return (
    <section id="experience" className="section experience">
      <h2>Experience</h2>

      <ul className="experience__list">
        {experiences.map((entry) => (
          <li key={entry.role} className="experience__item">
            <span className="experience__period">{entry.period}</span>
            <h3>{entry.role}</h3>
            {entry.organization && (
              <p className="experience__organization">{entry.organization}</p>
            )}
            <ul className="experience__points">
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Experience