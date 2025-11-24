import SectionHeading from './SectionHeading'
import { aboutCards, principles } from '../content'
import { Cross } from 'lucide-react'

const AboutSection = () => (
  <section id="about" className="relative px-4 py-24 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-purple-50/30 overflow-hidden">

    {/* Floating Elements */}
    <div className="absolute top-20 left-10 w-20 h-20 bg-purple-100 rounded-full opacity-20 animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-16 h-16 bg-blue-100 rounded-full opacity-20 animate-pulse delay-1000"></div>

    <div className="relative mx-auto max-w-7xl space-y-20">
      {/* Header with Scripture */}
      <div className="text-center space-y-6">
        <SectionHeading
          title="About Us"
          subtitle="We are committed to building kingdom-minded leaders who will transform nations through Christ"
        />
        <div className="max-w-3xl mx-auto">
          <blockquote className="text-lg italic text-slate-600 leading-relaxed border-l-4 border-purple-400 pl-6 bg-white/50 backdrop-blur-sm rounded-r-lg py-4 px-6 shadow-sm">
            "For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, plans to give you hope and a future."
            <cite className="block mt-2 text-sm font-semibold text-purple-600">— Jeremiah 29:11</cite>
          </blockquote>
        </div>
      </div>

      {/* Vision Mission Purpose */}
      <div className="space-y-12">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-purple-600 mb-2">Our Foundation</p>
          <h3 className="text-3xl font-bold text-slate-900">Vision · Mission · Purpose</h3>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {aboutCards.map((card, index) => {
            const Icon = card.icon
            return (
              <article
                key={card.title}
                className="group relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 hover:border-purple-200 overflow-hidden"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                {/* Icon */}
                <div className="relative z-10 flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <Icon className="h-10 w-10 text-white" />
                </div>

                {/* Content */}
                <div className="relative z-10 text-center">
                  <h4 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-purple-700 transition-colors">{card.title}</h4>
                  <p className="text-slate-700 leading-relaxed">{card.text}</p>
                </div>

                {/* Decorative Element */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-100 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Core Principles */}
      <div className="space-y-12">
        <div className="text-center">
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Our Core Principles</h3>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Anchors that shape doctrine, accountability, and the communities we serve.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle, index) => {
            const Icon = principle.icon
            return (
              <article
                key={principle.title}
                className="group relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-2xl hover:border-purple-200 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-purple-50 to-transparent rounded-bl-full opacity-50"></div>

                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-purple-700 transition-colors">{principle.title}</h4>
                      {principle.scripture && (
                        <p className="text-sm uppercase tracking-wide text-purple-600 font-medium">{principle.scripture}</p>
                      )}
                    </div>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{principle.description}</p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-50/0 via-purple-50/50 to-purple-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center">
        <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-8 py-4 shadow-lg border border-white/20">
          <Cross className="h-6 w-6 text-purple-600" />
          <span className="text-lg font-semibold text-slate-900">Join us in building God's kingdom</span>
          <Cross className="h-6 w-6 text-purple-600" />
        </div>
      </div>
    </div>
  </section>
)

export default AboutSection
