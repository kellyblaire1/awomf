import SectionHeading from './SectionHeading'
import { collegeHighlights } from '../content'

const CollegeSection = () => (
  <section id="college" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl space-y-16">
      <SectionHeading
        title="Online Bible College"
        subtitle="Equip yourself with biblical knowledge and ministerial tools for effective kingdom service"
      />
      <div className="overflow-hidden rounded-[40px] bg-gradient-to-br from-white via-purple-50/50 to-purple-100/30 shadow-2xl border border-purple-100/50">
        <div className="grid items-center gap-12 p-12 lg:grid-cols-2">
          <div className="space-y-8">
            <p className="text-sm uppercase tracking-[0.4em] text-purple-600">Transform your ministry</p>
            <h3 className="text-4xl font-bold text-purple-900 leading-tight">Hybrid classrooms built for busy ministers.</h3>
            <p className="text-lg text-purple-700 leading-relaxed">
              Study online or in micro-residencies with seasoned apostles and theologians. We blend scholarship with
              prophetic formation so you can lead communities with clarity, compassion, and credibility.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {collegeHighlights.map((item) => {
                const Icon = item.icon
                return (
                  <article key={item.title} className="rounded-2xl bg-white/10 backdrop-blur-md p-6 border border-white/20 hover:bg-white/20 transition-colors hover:shadow-lg">
                    <Icon className="mb-3 h-6 w-6 text-purple-600" />
                    <h4 className="font-semibold text-purple-900">{item.title}</h4>
                    <p className="text-sm text-purple-700 mt-2">{item.description}</p>
                  </article>
                )
              })}
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="rounded-2xl bg-purple-600 px-8 py-4 font-semibold text-white shadow-lg hover:bg-purple-700 transition-colors hover:scale-105">Enroll Now</button>
              <button className="rounded-2xl border border-purple-300 px-8 py-4 font-semibold text-purple-700 hover:bg-purple-50 transition-colors">Download Prospectus</button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-8 -left-8 h-40 w-40 rounded-full bg-purple-200/30 blur-3xl" />
            <img
              src="/assets/1000201201-BGEHg_VS.jpg"
              alt="Bible College Graduation"
              className="relative h-96 w-full rounded-[30px] object-cover shadow-2xl shadow-purple-200/50 hover:shadow-purple-300/70 transition-shadow"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default CollegeSection
