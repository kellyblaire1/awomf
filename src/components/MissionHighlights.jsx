import { heroHighlights } from '../content'

const MissionHighlights = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-3">
          {heroHighlights.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group text-center rounded-2xl bg-white p-8 shadow-lg border border-slate-100 transition-all duration-300 hover:shadow-xl hover:scale-105"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold uppercase tracking-wider text-slate-600 mb-2">{item.title}</h3>
                <p className="text-2xl font-bold text-slate-900">{item.subtitle}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default MissionHighlights