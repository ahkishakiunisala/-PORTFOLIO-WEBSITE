import { school, trainings, previousSchools } from '../data/education'
import './Education.css'

function Education() {
  return (
    <section id="education" className="section education">
      <h2>Education</h2>

      <article className="education__school">
        <h3>{school.name}</h3>
        <p className="education__program">{school.program}</p>
        <p className="education__meta">
          {school.status} &middot; {school.period}
        </p>
        <p className="education__meta">{school.graduation}</p>

        <p className="education__label">Relevant subjects</p>
        <ul className="education__tags">
          {school.subjects.map((subject) => (
            <li key={subject} className="education__tag">
              {subject}
            </li>
          ))}
        </ul>
      </article>
      <h3 className="education__heading">Previous Schools</h3>
      <ul className="education__list">
        {previousSchools.map((item) => (
          <li key={item.name} className="education__item">
            <span className="education__date">{item.period}</span>
            <span className="education__title">{item.name}</span>
            <span className="education__details">
              {item.level} &middot; {item.location}
            </span>
          </li>
        ))}
      </ul>
      <h3 className="education__heading">Seminars and Training</h3>
      <ul className="education__list">
        {trainings.map((item) => (
          <li key={item.title} className="education__item">
            <span className="education__date">{item.date}</span>
            <span className="education__title">{item.title}</span>
            <span className="education__details">{item.details}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Education