import { useEffect, useState } from 'react'
import SectionHeading from './SectionHeading'
import { accentIcons, testimonies } from '../content'

const TestimonyCarousel = () => {
  const [index, setIndex] = useState(0)
  const RatingIcon = accentIcons.rating

  useEffect(() => {
    const interval = setInterval(() => setIndex((prev) => (prev + 1) % testimonies.length), 7000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 bg-slate-500">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          title="Stories of Renewal"
          subtitle="Testimonies from covenant partners."
          titleClass="text-6xl font-bold text-white mb-4 leading-tight"
          subtitleClass="text-xl text-slate-200 max-w-4xl mx-auto leading-relaxed"
        />
        <div className="relative min-h-[320px] overflow-hidden rounded-[40px] bg-gradient-to-br from-white to-slate-50 p-10 text-slate-900 shadow-2xl">
          {testimonies.map((item, itemIndex) => (
            <article
              key={item.name}
              className={`absolute  transition-all duration-700 ${
                itemIndex === index ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-10 opacity-0'
              }`}
            >
              <div className="flex items-center gap-2 text-amber-500">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <RatingIcon key={starIndex} className="h-5 w-5" />
                ))}
              </div>
              <p className="mt-10 text-2xl font-light leading-relaxed">"{item.quote}"</p>
              <p className="mt-8 text-base uppercase tracking-[0.3em] text-slate-600 font-medium">{item.name}</p>
              <p className="text-slate-700">{item.role}</p>
            </article>
          ))}
          <div className="absolute inset-x-0 bottom-8 flex justify-center gap-3">
            {testimonies.map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                onClick={() => setIndex(dotIndex)}
                className={`h-3 rounded-full transition-all duration-300 hover:scale-110 ${dotIndex === index ? 'w-12 bg-purple-600' : 'w-8 bg-slate-300'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonyCarousel
