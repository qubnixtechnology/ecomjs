import { useEffect, useState } from 'react'
import Button from '../Button/Button'

const collectionCards = [
  {
    title: 'Men Collection',
    category: 'Gents',
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80',
  },
  {
    
    title: 'Women Collection',
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80',
  },
]

function HeroCarousel({ slides, onCategoryChange }) {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((slide) => (slide + 1) % slides.length)
    }, 4200)

    return () => clearInterval(timer)
  }, [slides.length])

  const slide = slides[activeSlide]

  return (
    <section className="hero-carousel" id="top">
      <img className="hero-background" src={slide.image} alt={slide.alt} />
      <video
        className="hero-video-background"
        autoPlay
        muted
        loop
        playsInline
        poster={slide.image}
        aria-hidden="true"
      >
        <source
          src="https://videos.pexels.com/video-files/7855136/7855136-hd_1920_1080_25fps.mp4"
          type="video/mp4"
        />
      </video>

      <div className="hero-copy">
        <p className="eyebrow">New Collection</p>
        <h1>Qubnix Style. Premium Quality.</h1>
        <p>Timeless pieces crafted for comfort and made to last.</p>
        <div className="hero-actions">
          <Button as="a" href="#products" size="lg" variant="dark">
            Shop now
            <span>→</span>
          </Button>
        </div>
      </div>

      <div className="hero-collection-stack">
        {collectionCards.map((card) => (
          <button
            type="button"
            className="hero-collection-card"
            key={card.title}
            onClick={() => onCategoryChange(card.category)}
          >
            <span>
              <strong>{card.title}</strong>
              <small>Shop Now →</small>
            </span>
            <img src={card.image} alt={card.title} />
          </button>
        ))}
      </div>

      <div className="slide-dots" aria-label="Hero slides">
        {slides.map((item, index) => (
          <button
            className={activeSlide === index ? 'active' : ''}
            type="button"
            key={item.id}
            onClick={() => setActiveSlide(index)}
            aria-label={`Show ${item.label}`}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroCarousel
