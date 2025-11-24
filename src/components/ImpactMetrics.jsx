import { impactMetrics } from '../content'

const ImpactMetrics = () => (
  <section className="relative px-4 py-24 sm:px-6 lg:px-8">
    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/1000201235-G_rFZybK.jpg')" }} />
    <div className="absolute inset-0 bg-black/60" />
    <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-white/10 backdrop-blur-md shadow-2xl border border-white/20">
      <div className="grid gap-8 p-10 sm:grid-cols-3">
        {impactMetrics.map((metric) => (
          <article key={metric.label} className="rounded-3xl bg-white/20 backdrop-blur-md p-8 text-center border border-white/30 hover:bg-white/30 transition-colors hover:scale-105 hover:shadow-lg">
            <p className="text-5xl font-semibold text-white mb-2">{metric.value}</p>
            <p className="text-sm uppercase tracking-[0.3em] text-purple-200 font-medium">{metric.label}</p>
            <p className="text-base text-white/90 mt-2">{metric.detail}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default ImpactMetrics
