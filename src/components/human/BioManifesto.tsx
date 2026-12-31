import React from 'react'
import { BIO_COPY } from '../../data/profile'

export const BioManifesto: React.FC = () => {
  const words = BIO_COPY.manifesto.split(' ')

  return (
    <section className="bio" aria-label="Manifesto">
      <p className="bio-copy">
        {words.map((word, idx) => (
          <React.Fragment key={idx}>
            <span className="w" style={{ opacity: 0.14 }}>
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </p>
      <p className="bio-pidgin">{BIO_COPY.punchline}</p>
    </section>
  )
}
