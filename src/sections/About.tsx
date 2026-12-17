import './About.css'

interface Highlight {
  label: string
  value: string
}

const highlights: Highlight[] = [
  { label: 'Interests', value: 'Networking and multimedia' },
  { label: 'Qualities', value: 'Hardworking, calm, and creative' },
  { label: 'Goal', value: 'Public safety service, such as the BFP or PNP' },
]

function About() {
  return (
    <section id="about" className="section about">
      <h2>About Me</h2>

      <div className="about__text">
        <p>
          Hi, I&rsquo;m Ahkisha Mikelle Kiunisala, a 4th-year Information
          Technology student at Northern Bukidnon State College, expecting to
          graduate in 2027.
        </p>
        <p>
          I chose IT for the opportunities it offers, and along the way I
          developed a real interest in networking, where I&rsquo;ve worked with
          routing, IP addressing, and VLANs in Cisco Packet Tracer, and in
          multimedia, where I edit videos for school. I&rsquo;m hardworking,
          calm, and creative, and I volunteer in barangay outreach and
          children&rsquo;s feeding programs in Bukidnon.
        </p>
        <p>
          After graduation, I aim to serve in public safety, such as the BFP or
          PNP, and to bring my networking and multimedia skills to that work.
        </p>
      </div>

      <ul className="about__highlights">
        {highlights.map(({ label, value }) => (
          <li key={label} className="about__card">
            <span className="about__label">{label}</span>
            <span className="about__value">{value}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default About