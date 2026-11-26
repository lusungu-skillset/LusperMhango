'use client'

import { Pause, Play } from 'lucide-react'
import { type CSSProperties, useId, useState } from 'react'
import styles from './mindset-orbit.module.css'

const planets = [
  {
    name: 'Think',
    description: 'I research the question, test assumptions and work through the problem.',
    rx: 26, ry: 29, angle: 212,
  },
  {
    name: 'Build',
    description: 'I turn ideas into working software through design and implementation.',
    rx: 31, ry: 33.5, angle: 306,
  },
  {
    name: 'Ship',
    description: 'I take a solution from a working build to a release people can use.',
    rx: 35.5, ry: 38, angle: 36,
  },
  {
    name: 'Maintain',
    description: 'I keep systems reliable and improve them as people’s needs change.',
    rx: 40, ry: 42.5, angle: 130,
  },
] as const

const sunDescription = 'I draw on different disciplines to adapt, try new ideas and solve problems.'

export function MindsetOrbit() {
  const id = useId()
  const [paused, setPaused] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const current = hovered ?? focused ?? selected
  const detail = current === null ? null : planets[current]

  return (
    <figure className={styles.figure} aria-label="Versatile Mind: my approach to work">
      <div className={styles.chart} data-paused={paused}>
        <svg className={styles.tracks} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id={`${id}-shade`} cx="32%" cy="25%" r="76%">
              <stop stopColor="#d5d4d0" />
              <stop offset=".52" stopColor="#959590" />
              <stop offset="1" stopColor="#50514e" />
            </radialGradient>
            <g id={`${id}-terrain`}>
              <path d="M5 12q5-6 12-4t13 0M8 25q4-2 9 0t8-1" fill="none" stroke="#343531" strokeWidth="1.3" opacity=".22" />
              <g fill="#464742" opacity=".23">
                <ellipse cx="10" cy="15" rx="1.8" ry="1.3" />
                <ellipse cx="21" cy="20" rx="2.5" ry="1.8" />
                <circle cx="24" cy="16" r=".9" />
              </g>
            </g>
          </defs>
          {planets.map(({ name, rx, ry }) => (
            <ellipse key={name} cx="50" cy="50" rx={rx} ry={ry} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>

        <div className={styles.sun}>
          <span className={styles.sunLabel}>Versatile Mind</span>
          <span className="sr-only">{sunDescription}</span>
        </div>

        {planets.map(({ name, description, rx, ry, angle }, index) => (
          <button
            key={name}
            type="button"
            className={styles.planet}
            style={{ '--rx': `${rx}%`, '--ry': `${ry}%`, '--phase': `${angle}deg` } as CSSProperties}
            data-still={hovered === index || focused === index || selected === index}
            aria-labelledby={`${id}-label-${name}`}
            aria-describedby={`${id}-detail-${name}`}
            aria-pressed={selected === index}
            onPointerEnter={event => { if (event.pointerType !== 'touch') setHovered(index) }}
            onPointerLeave={() => setHovered(null)}
            onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setFocused(index) }}
            onBlur={() => setFocused(null)}
            onClick={() => setSelected(previous => previous === index ? null : index)}
          >
            <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
              <circle cx="16" cy="16" r="15.5" fill={`url(#${id}-shade)`} />
              <use href={`#${id}-terrain`} transform={`rotate(${index * 65} 16 16)`} />
            </svg>
            <span id={`${id}-label-${name}`} className={styles.label}>{name}</span>
            <span id={`${id}-detail-${name}`} className="sr-only">{description}</span>
          </button>
        ))}
      </div>

      <figcaption className={`${styles.caption} type-small`}>
        <p aria-hidden="true">
          <strong>{detail?.name ?? 'Versatile Mind'}</strong>
          {detail?.description ?? sunDescription}
        </p>
        <button
          className={styles.motion}
          type="button"
          aria-label={paused ? 'Resume orbital motion' : 'Pause orbital motion'}
          onClick={() => setPaused(previous => !previous)}
        >
          {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
          {paused ? 'Resume' : 'Pause'}
        </button>
      </figcaption>
    </figure>
  )
}
