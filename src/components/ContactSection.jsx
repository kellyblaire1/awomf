import SectionHeading from './SectionHeading'
import { contactDetails, officeHours } from '../content'

const ContactSection = () => (
  <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl space-y-16">
      <SectionHeading
        title="Contact Us"
        subtitle="Get in touch with us for ministry inquiries, partnership opportunities, or spiritual guidance"
      />
      <div className="grid gap-12 rounded-[32px] bg-white/10 backdrop-blur-md p-12 shadow-xl shadow-purple-100/50 border border-white/20 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-10">
          <div className="rounded-[28px] bg-white/10 backdrop-blur-md p-8 border border-white/20 hover:bg-white/20 transition-colors">
            <h3 className="text-2xl font-semibold text-purple-900">Get In Touch</h3>
            <div className="mt-8 space-y-6">
              {contactDetails.map((detail) => {
                const Icon = detail.icon
                return (
                  <div key={detail.title} className="flex items-start gap-5">
                    <span className="rounded-2xl bg-purple-600 p-4 text-white shadow-lg hover:shadow-xl transition-shadow">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-purple-500 font-medium">{detail.title}</p>
                      {detail.description.map((line) => (
                        <p key={line} className="text-purple-800 text-base leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="rounded-[28px] bg-white/10 backdrop-blur-md p-8 border border-white/20">
            <h4 className="text-xl font-semibold text-purple-900">Office Hours</h4>
            <div className="mt-3 space-y-0 text-purple-700">
              {officeHours.map((slot) => (
                <div key={slot.label} className="flex items-center justify-between py-1">
                  <span className="text-base">{slot.label}</span>
                  <span className="font-semibold text-purple-900 text-base">{slot.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-[28px] bg-white/90 backdrop-blur-md p-10 shadow-lg border border-white/20">
          <h3 className="text-2xl font-semibold text-purple-900">Send us a Message</h3>
          <form className="mt-8 space-y-6" onSubmit={(event) => event.preventDefault()}>
            <div className="grid gap-6 md:grid-cols-2">
              <label className="text-sm font-semibold text-purple-700">
                First Name
                <input
                  type="text"
                  required
                  placeholder="Your first name"
                  className="mt-3 w-full rounded-2xl border border-purple-200 px-5 py-4 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all hover:border-purple-300"
                />
              </label>
              <label className="text-sm font-semibold text-purple-700">
                Last Name
                <input
                  type="text"
                  required
                  placeholder="Your last name"
                  className="mt-3 w-full rounded-2xl border border-purple-200 px-5 py-4 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all hover:border-purple-300"
                />
              </label>
            </div>
            <label className="text-sm font-semibold text-purple-700">
              Email
              <input
                type="email"
                required
                placeholder="your.email@example.com"
                className="mt-3 w-full rounded-2xl border border-purple-200 px-5 py-4 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all hover:border-purple-300"
              />
            </label>
            <label className="text-sm font-semibold text-purple-700">
              Phone
              <input
                type="tel"
                placeholder="Your phone number"
                className="mt-3 w-full rounded-2xl border border-purple-200 px-5 py-4 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all hover:border-purple-300"
              />
            </label>
            <label className="text-sm font-semibold text-purple-700">
              Message
              <textarea
                rows="5"
                placeholder="How can we help you?"
                className="mt-3 w-full rounded-3xl border border-purple-200 px-5 py-4 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all hover:border-purple-300 resize-none"
              />
            </label>
            <button className="w-full rounded-2xl bg-gradient-to-r from-purple-600 to-purple-700 py-4 font-semibold text-white hover:from-purple-700 hover:to-purple-800 transition-all hover:scale-[1.02] shadow-lg hover:shadow-xl focus:ring-2 focus:ring-purple-200">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>
)

export default ContactSection
