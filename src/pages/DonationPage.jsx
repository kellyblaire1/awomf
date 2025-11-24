import GivingSection from '../components/GivingSection'
import { donationChannels, donationOptions, donationPoints } from '../content'
import { Heart, Users, BookOpen, Globe, Phone, Mail } from 'lucide-react'

const DonationPage = () => (
  <div className="min-h-screen bg-slate-900">
    <div className="space-y-16 px-4 pb-20 sm:px-6 lg:px-8 pt-8">
      {/* Hero Section */}
      <section className="mx-auto max-w-4xl space-y-6 pt-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-purple-800 px-5 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-purple-300">
          Partner with AWOMF
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-100 leading-tight">
          Your Gift Changes Lives
        </h1>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
          Join thousands of supporters funding scholarships, wellness programs, and apostolic missions that transform communities and enthrone Christ across nations.
        </p>
      </section>

      {/* Donation Form */}
      <GivingSection />

      {/* Impact Stories */}
      <section className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-100 mb-4">Real Impact, Real Stories</h2>
          <p className="text-lg text-slate-600">See how your generosity transforms lives and communities</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Users,
              title: 'Scholarships Funded',
              description: '120+ emerging pastors equipped with biblical training and leadership skills',
              impact: '$25 funds 1 week of study materials'
            },
            {
              icon: Heart,
              title: 'Wellness Support',
              description: 'Pastors receive counseling, retreats, and crisis relief through our care programs',
              impact: '$100 supports 1 day of crisis relief'
            },
            {
              icon: Globe,
              title: 'Global Outreach',
              description: 'City missions, crusades, and apostolic initiatives reaching 42 mission fields',
              impact: '$500 enables outreach materials for 1 city'
            }
          ].map((story, index) => (
            <div key={index} className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700">
              <div className="w-12 h-12 bg-purple-800 rounded-xl flex items-center justify-center mb-4">
                <story.icon className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-2">{story.title}</h3>
              <p className="text-slate-400 mb-4">{story.description}</p>
              <div className="bg-amber-800 border border-amber-700 rounded-lg p-3">
                <p className="text-sm font-medium text-amber-100">{story.impact}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ways to Give */}
      <section className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-100 mb-4">Multiple Ways to Give</h2>
          <p className="text-lg text-slate-400">Choose the method that works best for you</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {donationOptions.map((option, index) => (
            <div key={index} className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700 hover:shadow-xl transition-shadow">
              <div className="w-10 h-10 bg-purple-800 rounded-lg flex items-center justify-center mb-4">
                <span className="text-purple-400 font-bold">{index + 1}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">{option.title}</h3>
              <p className="text-slate-400">{option.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Payment Channels */}
      <section className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-100 mb-4">Direct Transfer Options</h2>
          <p className="text-lg text-slate-400">For those who prefer traditional banking methods</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {donationChannels.map((channel, index) => (
            <div key={index} className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700 text-center">
              <h3 className="text-lg font-bold text-slate-100 mb-2">{channel.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{channel.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Support Section */}
      <section className="mx-auto max-w-4xl">
        <div className="bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-700">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-100 mb-2">Need Assistance?</h2>
            <p className="text-slate-400">Our team is here to help with your donation</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex items-center gap-4 p-4 bg-slate-700 rounded-xl">
              <div className="w-10 h-10 bg-purple-800 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-100">Email Support</p>
                <a href="mailto:abilityadvanceschool@gmail.com" className="text-purple-400 hover:text-purple-300">
                  abilityadvanceschool@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-slate-700 rounded-xl">
              <div className="w-10 h-10 bg-purple-800 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-100">Phone Support</p>
                <a href="tel:+2348071318105" className="text-purple-400 hover:text-purple-300">
                  +234 807 131 8105
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
)

export default DonationPage

