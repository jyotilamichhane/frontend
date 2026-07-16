import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/api.js'
import { resolveImageUrl } from '../utils/media.js'

const AUTO_ADVANCE_MS = 5000

function HeroSlider() {
  const [slides, setSlides] = useState([])
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    api.get('/slides').then(res => setSlides(res.data)).catch(() => {})
  }, [])

  useEffect(() => {
    if (slides.length <= 1) return
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % slides.length)
    }, AUTO_ADVANCE_MS)
    return () => clearInterval(timerRef.current)
  }, [slides.length])

  const goTo = (index) => {
    clearInterval(timerRef.current)
    setCurrent(index)
  }

  const prev = () => goTo((current - 1 + slides.length) % slides.length)
  const next = () => goTo((current + 1) % slides.length)

  if (slides.length === 0) return null

  return (
    <section className="hero-slider">
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`hero-slide ${i === current ? 'hero-slide-active' : ''}`}
          style={{ backgroundImage: `url(${resolveImageUrl(slide.imageUrl)})` }}
        >
          <div className="hero-slide-overlay">
            <div className="hero-slide-text">
              <h1>{slide.title}</h1>
              {slide.subtitle && <p>{slide.subtitle}</p>}
              {slide.linkUrl && slide.linkText && (
                <Link to={slide.linkUrl} className="hero-slide-btn">{slide.linkText}</Link>
              )}
            </div>
          </div>
        </div>
      ))}

      {slides.length > 1 && (
        <>
          <button className="hero-slider-arrow hero-slider-arrow-left" onClick={prev} aria-label="Previous slide">‹</button>
          <button className="hero-slider-arrow hero-slider-arrow-right" onClick={next} aria-label="Next slide">›</button>
          <div className="hero-slider-dots">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                className={`hero-slider-dot ${i === current ? 'hero-slider-dot-active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default HeroSlider
