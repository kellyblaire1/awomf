import { donationOptions, donationPoints } from '../content'

const HomeDonationSection = () => (
  <section id="donation" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl space-y-16">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-purple-600 font-medium">Partner with us</p>
        <h2 className="mt-6 text-5xl font-bold text-slate-900 leading-tight">Support Our Ministry</h2>
        <p className="mt-6 text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
          Every seed funds scholarships, healing spaces, and apostolic teams serving nations.
        </p>
      </div>
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8 rounded-[32px] bg-white/10 backdrop-blur-md p-10 shadow-xl shadow-purple-100/50 border border-white/20">
          <h3 className="text-3xl font-bold text-purple-900">Make a Difference</h3>
          <p className="text-lg text-purple-700 leading-relaxed">
            Your generous donations help us provide ministerial education, support emerging leaders, and organize
            transformative conferences and outreaches. Every contribution makes a lasting impact on kingdom advancement.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {donationPoints.map((point) => (
              <article key={point} className="rounded-2xl border border-purple-100 bg-purple-50/80 p-5 text-purple-700 hover:bg-purple-50 transition-colors">
                {point}
              </article>
            ))}
          </div>
          <div className="rounded-2xl bg-green-50/80 p-6 border border-green-200 mt-8">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-green-100 p-2">
                <svg className="h-5 w-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-green-900">100% of donations go to ministry work</p>
                <p className="text-sm text-green-700">Administrative costs covered by separate funding</p>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-[32px] bg-white/10 backdrop-blur-md p-10 text-purple-900 shadow-2xl border border-white/20">
          <h4 className="text-xl font-semibold tracking-wide text-purple-700">Online Giving Options</h4>
          <div className="mt-8 space-y-6">
            {donationOptions.map((option) => (
              <article key={option.title} className="rounded-2xl bg-purple-50/80 p-5 border border-purple-100 hover:bg-purple-50 transition-colors">
                <h5 className="font-semibold text-purple-900">{option.title}</h5>
                <p className="text-sm text-purple-700 mt-1">{option.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 space-y-4">
            <button className="w-full rounded-2xl bg-purple-600 py-4 font-semibold !text-white hover:bg-purple-700 transition-colors hover:scale-[1.02] shadow-lg">Donate Now</button>
            <button className="w-full rounded-2xl border border-purple-300 py-4 font-semibold text-purple-700 hover:bg-purple-50 transition-colors">
              Set Up Recurring Giving
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default HomeDonationSection
