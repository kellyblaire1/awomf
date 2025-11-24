import { privacySections } from '../content'

const PrivacyPage = () => (
  <div className="bg-slate-900 px-4 pb-20 pt-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-4xl space-y-6">
      <p className="text-xs uppercase tracking-[0.3em] text-purple-300">Policies</p>
      <h1 className="text-4xl font-bold text-white">Privacy Policy</h1>
      <p className="text-lg text-gray-300">
        We handle every testimony, prayer request, and donation with reverence. This policy outlines how Ability World Outreach
        Ministerial Fellowship collects, uses, and protects personal information.
      </p>
      <div className="space-y-6 rounded-[32px] bg-slate-800 p-8 shadow">
        {privacySections.map((section) => (
          <article key={section.title} className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">{section.title}</h2>
            <ul className="list-disc space-y-2 pl-6 text-gray-300">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="text-sm text-gray-400">
        For privacy inquiries, email <a href="mailto:abilityadvanceschool@gmail.com" className="text-purple-300 underline">abilityadvanceschool@gmail.com</a>.
      </p>
    </div>
  </div>
)

export default PrivacyPage
