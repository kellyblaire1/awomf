import { Calendar } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { eventActivities, upcomingEvents, galleryImages, featuredEvents } from '../content'

const EventsSection = () => (
  <section id="events" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl space-y-20">
      <SectionHeading
        title="Events"
        subtitle="Join us for transformative gatherings, conferences, and fellowship meetings"
      />

      <div className="grid gap-8 md:grid-cols-3">
        {eventActivities.map((activity) => (
          <article key={activity} className="rounded-3xl bg-white p-8 shadow-md border border-slate-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors">
              <Calendar className="h-6 w-6" />
            </div>
            <p className="font-semibold text-slate-900 text-lg">{activity}</p>
          </article>
        ))}
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        {upcomingEvents.map((event) => (
          <article key={event.title} className="rounded-[32px] bg-white p-10 text-slate-900 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <p className="text-purple-500 text-sm uppercase tracking-[0.4em]">{event.year}</p>
            <h4 className="text-3xl font-semibold mt-2">{event.title}</h4>
            <p className="text-slate-600 mt-1">{event.location}</p>
            <p className="text-slate-700 mt-4 leading-relaxed">{event.description}</p>
          </article>
        ))}
      </div>

      <div className="rounded-[32px] bg-white p-10 shadow-lg border border-slate-100">
        <h3 className="mb-8 text-3xl font-bold text-slate-900">Signature Summits</h3>
        <div className="grid gap-8 lg:grid-cols-2">
          {featuredEvents.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-[28px] bg-white border border-slate-200 hover:border-purple-200 transition-all duration-300 hover:shadow-md group">
              <div className="relative h-64">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-xs uppercase tracking-[0.3em] text-purple-200">{item.date}</p>
                  <p className="text-2xl font-semibold">{item.title}</p>
                  <p className="text-sm text-purple-200">{item.location}</p>
                </div>
              </div>
              <div className="space-y-4 px-8 py-6">
                <p className="text-slate-600 text-lg">{item.theme}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-8 text-center text-3xl font-bold text-slate-900">Gallery</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {galleryImages.map((image) => (
            <div key={image.src} className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-purple-900/0 group-hover:bg-purple-900/20 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default EventsSection
