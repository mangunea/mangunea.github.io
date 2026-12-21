import { useState } from 'react'
import { asset } from '../utils.js'
import { ArrowIcon, CodeIcon, GamepadIcon } from './Icons.jsx'

const ICONS = { 'Game Development': GamepadIcon }

export default function Window({ images = [], category, preview = false }) {
  const [index, setIndex] = useState(0)
  const [failed, setFailed] = useState({})
  const Icon = ICONS[category] || CodeIcon
  const shown = preview ? images.slice(0, 1) : images
  const count = shown.length
  const current = shown[index]
  const showImage = current && !failed[current.src]

  function go(step) {
    setIndex((index + step + count) % count)
  }

  return (
    <div className="win" aria-hidden={preview || count === 0 ? 'true' : undefined}>
      <div className="win__bar">
        <i />
        <i />
        <i />
      </div>
      <div className="win__body">
        {current ? (
          <img
            key={current.src}
            src={asset(current.src)}
            alt={preview ? '' : current.alt || ''}
            loading="lazy"
            onError={() => setFailed((previous) => ({ ...previous, [current.src]: true }))}
          />
        ) : (
          <Icon className="win__icon" />
        )}
        {count > 1 && (
          <>
            <button type="button" className="win__nav win__nav--prev" aria-label="Previous image" onClick={() => go(-1)}>
              <ArrowIcon />
            </button>
            <button type="button" className="win__nav win__nav--next" aria-label="Next image" onClick={() => go(1)}>
              <ArrowIcon />
            </button>
            <span className="win__count" role="status">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>
    </div>
  )
}