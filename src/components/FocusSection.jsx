import SectionHeading from './SectionHeading'
import { ministryFocus } from '../content'

const FocusSection = () => (
  <section id="ministries" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto grid max-w-7xl gap-12 rounded-[40px] bg-white/10 backdrop-blur-md p-12 shadow-xl shadow-purple-100/50 border border-white/20 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-8">
        <SectionHeading
          title="Beyond the Sanctuary"
          subtitle="Curated ecosystems that blend theology, activism, healing, and digital innovation."
        />
        <p className="text-xl text-slate-600 leading-relaxed">
          Each initiative is a laboratory where ministers can encounter God, receive strategic counsel, and deploy
          solutions that restore equity in their cities. We partner with boards, churches, and civic leaders to ensure
          gospel impact is measurable and sustainable.
        </p>
        <div className="rounded-2xl bg-white/10 backdrop-blur-md p-6 border border-white/20 text-purple-700 shadow-lg">
          <p className="text-lg italic">"Leadership without presence is noise. Presence without strategy is short-lived."</p>
          <p className="mt-3 font-semibold text-purple-900">— AWOMF Governing Council</p>
        </div>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {ministryFocus.map((item) => {
          const Icon = item.icon
          return (
            <article
              key={item.title}
              className="text-center rounded-3xl bg-white p-8 shadow-lg border border-slate-100 transition-all hover:scale-105 hover:shadow-xl"
            >
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg">
                <Icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 text-base leading-relaxed">{item.description}</p>
            </article>
          )
        })}
      </div>
    </div>
  </section>
)

export default FocusSection
