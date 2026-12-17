import { useRef, useState } from 'react'
import { certificates } from '../data/certificates'
import type { Certificate } from '../data/certificates'
import './Certificates.css'

function Certificates() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<Certificate | null>(null)

  const openViewer = (certificate: Certificate) => {
    setSelected(certificate)
    dialogRef.current?.showModal()
  }

  const closeViewer = () => dialogRef.current?.close()

  return (
    <section id="certificates" className="section certificates">
      <h2>Certificates</h2>
      <p className="certificates__intro">
        Tap a certificate to view it larger.
      </p>

      <ul className="certificates__grid">
        {certificates.map((certificate) => (
          <li key={certificate.file}>
            <button
              type="button"
              className="certificates__card"
              onClick={() => openViewer(certificate)}
            >
              <img
                src={`/images/certificates/${certificate.file}`}
                alt={`${certificate.type}: ${certificate.title}`}
                loading="lazy"
              />
              <span className="certificates__title">{certificate.title}</span>
              <span className="certificates__meta">
                {certificate.type} &middot; {certificate.date}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="certificates__dialog"
        aria-label="Certificate preview"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeViewer()
        }}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="certificates__viewer">
            <button
              type="button"
              className="certificates__close"
              onClick={closeViewer}
              aria-label="Close preview"
            >
              ✕
            </button>
            <img
              src={`/images/certificates/${selected.file}`}
              alt={`${selected.type}: ${selected.title}`}
            />
            <p className="certificates__caption">
              <strong>{selected.title}</strong>
              <br />
              {selected.issuer} &middot; {selected.date}
            </p>
          </div>
        )}
      </dialog>
    </section>
  )
}

export default Certificates