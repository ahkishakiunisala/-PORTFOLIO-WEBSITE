import { skillCategories } from '../data/skills'
import './Skills.css'

function Skills() {
  return (
    <section id="skills" className="section skills">
      <h2>Technical Skills</h2>
      <p className="skills__intro">Skills and tools I have worked with.</p>

      <div className="skills__grid">
        {skillCategories.map(({ category, items }) => (
          <article key={category} className="skills__card">
            <h3>{category}</h3>
            <ul className="skills__tags">
              {items.map((item) => (
                <li key={item} className="skills__tag">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills