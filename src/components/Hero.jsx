import { useEffect, useState } from 'react'
import { heroSlides, heroHighlights } from '../content'

const Hero = () => {
  const [index, setIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroSlides.length)
      setIsVisible(false)
      setTimeout(() => setIsVisible(true), 100)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section id="home" className="relative h-screen overflow-hidden bg-gradient-to-br from-slate-50 to-white">
      <div className="absolute inset-0">
        {heroSlides.map((slide, slideIndex) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              slideIndex === index ? 'opacity-100 scale-100' : 'pointer-events-none opacity-0 scale-105'
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transform: slideIndex === index ? 'translateY(0) scale(1)' : 'translateY(-10px) scale(1.05)',
            }}
          >
            <div className="absolute inset-0 bg-black/80" />
          </div>
        ))}
      </div>

      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 pb-12 text-white text-center sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-6 py-3 text-xs font-medium uppercase tracking-wide text-white border border-white/30">
              {heroSlides[index].badge}
            </p>
          </div>
          <div className={`transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h1 className="text-3xl font-bold leading-snug sm:text-4xl lg:text-5xl xl:text-6xl">
              {heroSlides[index].heading}
              <span className="block text-2xl font-light text-purple-200 lg:text-4xl xl:text-5xl">{heroSlides[index].accent}</span>
            </h1>
          </div>
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="text-base text-slate-100 sm:text-lg leading-relaxed max-w-3xl">{heroSlides[index].description}</p>
          </div>
          <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} flex flex-col gap-4 sm:flex-row justify-center`}>
            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="group inline-flex items-center justify-center rounded-full bg-purple-600 px-10 py-3 text-base font-semibold text-white shadow-lg shadow-purple-600/25 transition-all duration-300 hover:bg-purple-700 hover:shadow-xl hover:shadow-purple-600/40 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-600/50"
            >
              Discover Vision
              <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
            </button>
            <button
              type="button"
              onClick={() => scrollTo('college')}
              className="group inline-flex items-center justify-center rounded-full border-2 border-white px-10 py-3 text-base font-semibold text-white bg-transparent backdrop-blur-sm shadow-lg transition-all duration-300 hover:bg-white/10 hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/50"
            >
              Join Bible College
              <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-3">
          {heroSlides.map((slide, slideIndex) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => {
                setIndex(slideIndex)
                setIsVisible(false)
                setTimeout(() => setIsVisible(true), 100)
              }}
              aria-label={`Go to slide ${slideIndex + 1} of ${heroSlides.length}`}
              className={`h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2 ${
                slideIndex === index ? 'w-12 bg-purple-600 shadow-lg' : 'w-3 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
