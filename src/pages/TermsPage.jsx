import { termsSections } from '../content'

const TermsPage = () => (
  <div className="px-4 pb-20 pt-24 sm:px-6 lg:px-8 bg-gray-900 text-white">
    <div className="mx-auto max-w-4xl space-y-6">
      <p className="text-xs uppercase tracking-[0.3em] text-purple-300">Policies</p>
      <h1 className="text-4xl font-bold text-purple-100">Terms & Conditions</h1>
      <p className="text-lg text-purple-300">
        These terms outline expectations for our online resources, global gatherings, and donor partnerships. By engaging
        with AWOMF platforms, you agree to the guidelines below.
      </p>
      <div className="space-y-6 rounded-[32px] bg-gray-800 p-8 shadow">
        {termsSections.map((section) => (
          <article key={section.title} className="space-y-3">
            <h2 className="text-2xl font-semibold text-purple-100">{section.title}</h2>
            <ul className="list-disc space-y-2 pl-6 text-purple-300">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="text-sm text-purple-400">
        Questions about these terms? Reach us via <a href="mailto:abilityadvanceschool@gmail.com" className="text-purple-300 underline">abilityadvanceschool@gmail.com</a>.
      </p>
    </div>
  </div>
)

export default TermsPage
