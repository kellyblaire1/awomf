import SectionHeading from './SectionHeading'
import { leadershipStory, leadershipTeam } from '../content'

const LeadershipSection = () => (
  <section id="leadership" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl space-y-16">
      <SectionHeading
        title="Leadership Team"
        subtitle="A covenant council stewarding doctrine, prophetic direction, and operational excellence."
      />
      <div className="grid gap-12 rounded-[40px] bg-white/10 backdrop-blur-md p-10 shadow-xl shadow-purple-100/50 border border-white/20 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative">
          <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-purple-200/30 blur-3xl" />
          <img
            src={leadershipStory.image}
            alt="Leadership team"
            className="relative h-96 w-full rounded-[32px] object-cover shadow-2xl shadow-purple-200/50 hover:shadow-purple-300/70 transition-shadow"
          />
        </div>
        <div className="space-y-8">
          <h3 className="text-4xl font-bold text-purple-900">Seasoned Leadership</h3>
          <p className="text-lg text-purple-700 leading-relaxed">{leadershipStory.description}</p>
          <div className="grid gap-6 sm:grid-cols-2">
            {leadershipStory.stats.map((stat) => {
              const Icon = stat.icon
              return (
                <article key={stat.label} className="rounded-2xl bg-white/10 backdrop-blur-md p-6 text-center border border-white/20 hover:bg-white/20 transition-colors hover:shadow-md">
                  <Icon className="mx-auto mb-3 h-7 w-7 text-purple-600" />
                  <p className="text-3xl font-semibold text-purple-900">{stat.value}</p>
                  <p className="text-sm uppercase tracking-[0.3em] text-purple-600 font-medium">{stat.label}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {leadershipTeam.map((leader) => (
          <article key={leader.name} className="group rounded-3xl bg-gradient-to-br from-purple-50/20 to-pink-50/20 backdrop-blur-md p-6 shadow-lg border border-purple-200/30 hover:bg-gradient-to-br from-purple-100/30 to-pink-100/30 transition-all hover:scale-105 hover:shadow-xl hover:shadow-purple-200/30">
            <div className="text-center space-y-4">
              <div className="relative mx-auto w-28 h-28">
                <img
                  src={leader.image || `https://ui-avatars.com/api/?name=${leader.name}&background=6b7280&color=fff&size=150`}
                  alt={`${leader.name} portrait`}
                  className="w-full h-full rounded-full object-cover shadow-md ring-2 ring-purple-200/60 group-hover:ring-purple-300 transition-colors"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-slate-900 leading-tight">{leader.name}</h4>
                <p className="text-sm font-medium text-purple-600">{leader.role}</p>
                <span className="inline-block px-3 py-1 text-xs font-semibold text-purple-700 bg-purple-100 rounded-full">🌍 {leader.region}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default LeadershipSection
