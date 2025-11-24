import { useState } from 'react'
import { accentIcons, givingHighlights } from '../content'
import { CreditCard, Smartphone, Building2, Heart, Shield, Lock, CheckCircle, Calculator } from 'lucide-react'

const GivingSection = () => {
  const [step, setStep] = useState(1)
  const [amount, setAmount] = useState('')
  const [customAmount, setCustomAmount] = useState('')
  const [recurring, setRecurring] = useState(false)
  const [frequency, setFrequency] = useState('monthly')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    anonymous: false
  })

  const VerifyIcon = accentIcons.verify
  const CareIcon = accentIcons.care

  const presetAmounts = [25, 50, 100, 250, 500]

  const impactItems = [
    { amount: 25, impact: 'Provides 1 week of Bible study materials for a pastor' },
    { amount: 50, impact: 'Funds 1 scholarship hour for ministerial training' },
    { amount: 100, impact: 'Supports 1 day of crisis relief for a minister' },
    { amount: 250, impact: 'Enables 1 wellness retreat session' },
    { amount: 500, impact: 'Funds outreach materials for 1 city mission' }
  ]

  const getImpact = (amt) => {
    const numAmt = parseInt(amt) || 0
    return impactItems.find(item => item.amount <= numAmt)?.impact || 'Your gift supports our global ministry work'
  }

  const handleAmountSelect = (amt) => {
    setAmount(amt)
    setCustomAmount('')
  }

  const handleCustomAmount = (e) => {
    setCustomAmount(e.target.value)
    setAmount('')
  }

  const currentAmount = amount || customAmount

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Donation submitted:', { amount: currentAmount, recurring, frequency, paymentMethod, formData })
    setStep(4) // Success step
  }

  return (
    <section id="giving" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-slate-600 mb-6">
            Secure Giving Portal
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight text-slate-900 mb-6">
            Make a Difference Today
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Your generous gift funds scholarships, wellness programs, and global outreach initiatives that transform lives and communities.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Donation Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
              {/* Step Indicator */}
              <div className="flex items-center justify-center mb-8">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                      s <= step ? 'bg-purple-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      {s}
                    </div>
                    {s < 3 && <div className={`w-12 h-0.5 ${s < step ? 'bg-purple-600' : 'bg-slate-200'}`} />}
                  </div>
                ))}
              </div>

              {/* Step 1: Amount Selection */}
              {step === 1 && (
                <div className="space-y-8">
                  <h3 className="text-2xl font-bold text-slate-900 text-center">Choose Your Gift Amount</h3>

                  {/* Preset Amounts */}
                  <div className="grid grid-cols-3 gap-4">
                    {presetAmounts.map((amt) => (
                      <button
                        key={amt}
                        onClick={() => handleAmountSelect(amt)}
                        className={`p-4 rounded-xl border-2 text-center font-semibold transition-all ${
                          amount === amt
                            ? 'border-purple-600 bg-purple-50 text-purple-700'
                            : 'border-slate-200 hover:border-purple-300 text-slate-700'
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700">Or enter custom amount</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                      <input
                        type="number"
                        value={customAmount}
                        onChange={handleCustomAmount}
                        placeholder="Enter amount"
                        className="w-full pl-8 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Recurring Option */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="recurring"
                        checked={recurring}
                        onChange={(e) => setRecurring(e.target.checked)}
                        className="w-4 h-4 text-purple-600 border-slate-300 rounded focus:ring-purple-500"
                      />
                      <label htmlFor="recurring" className="text-slate-700 font-medium">Make this a recurring donation</label>
                    </div>

                    {recurring && (
                      <select
                        value={frequency}
                        onChange={(e) => setFrequency(e.target.value)}
                        className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="monthly">Monthly</option>
                        <option value="quarterly">Quarterly</option>
                        <option value="annually">Annually</option>
                      </select>
                    )}
                  </div>

                  {/* Impact Preview */}
                  {currentAmount && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Calculator className="w-5 h-5 text-amber-600" />
                        <span className="font-semibold text-amber-900">Your Impact</span>
                      </div>
                      <p className="text-amber-800">{getImpact(currentAmount)}</p>
                    </div>
                  )}

                  <button
                    onClick={nextStep}
                    disabled={!currentAmount}
                    className="w-full bg-purple-600 text-white py-4 rounded-xl font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Continue to Payment
                  </button>
                </div>
              )}

              {/* Step 2: Payment Method */}
              {step === 2 && (
                <div className="space-y-8">
                  <h3 className="text-2xl font-bold text-slate-900 text-center">Select Payment Method</h3>

                  <div className="space-y-4">
                    {[
                      { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                      { id: 'bank', label: 'Bank Transfer', icon: Building2 },
                      { id: 'mobile', label: 'Mobile Money', icon: Smartphone }
                    ].map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${
                          paymentMethod === method.id
                            ? 'border-purple-600 bg-purple-50'
                            : 'border-slate-200 hover:border-purple-300'
                        }`}
                      >
                        <method.icon className="w-6 h-6 text-slate-600" />
                        <span className="font-medium text-slate-700">{method.label}</span>
                        {paymentMethod === method.id && <CheckCircle className="w-5 h-5 text-purple-600 ml-auto" />}
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={prevStep}
                      className="flex-1 border border-slate-300 text-slate-700 py-4 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={nextStep}
                      disabled={!paymentMethod}
                      className="flex-1 bg-purple-600 text-white py-4 rounded-xl font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Personal Information */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <h3 className="text-2xl font-bold text-slate-900 text-center">Your Information</h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                        className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                        className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="anonymous"
                      checked={formData.anonymous}
                      onChange={(e) => setFormData({...formData, anonymous: e.target.checked})}
                      className="w-4 h-4 text-purple-600 border-slate-300 rounded focus:ring-purple-500"
                    />
                    <label htmlFor="anonymous" className="text-slate-700">Make this donation anonymous</label>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 border border-slate-300 text-slate-700 py-4 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-purple-600 text-white py-4 rounded-xl font-semibold hover:bg-purple-700 transition-colors"
                    >
                      Complete Donation
                    </button>
                  </div>
                </form>
              )}

              {/* Step 4: Success */}
              {step === 4 && (
                <div className="text-center space-y-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Thank You for Your Generous Gift!</h3>
                  <p className="text-slate-600">
                    Your donation of ${currentAmount} {recurring && `(${frequency})`} will make a real difference in our ministry work.
                  </p>
                  <p className="text-sm text-slate-500">
                    A receipt has been sent to your email. You will receive updates on how your gift is being used.
                  </p>
                  <button
                    onClick={() => setStep(1)}
                    className="bg-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors"
                  >
                    Make Another Donation
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Trust Badges */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
              <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                Security & Trust
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Lock className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-slate-600">SSL Encrypted</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-slate-600">PCI Compliant</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-slate-600">Audited Annually</span>
                </div>
              </div>
            </div>

            {/* Impact Stats */}
            {givingHighlights.map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
                <div className="flex items-center gap-4">
                  <VerifyIcon className="h-10 w-10 rounded-xl bg-purple-100 p-2 text-purple-600" />
                  <div>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                    <p className="text-xs uppercase tracking-wide text-slate-500">{stat.label}</p>
                    <p className="text-slate-600 text-sm mt-1">{stat.detail}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Payment Options */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-3">
                <CareIcon className="h-5 w-5 text-purple-600" />
                <h4 className="font-bold text-slate-900">Payment Methods</h4>
              </div>
              <p className="text-sm text-slate-600">Cards • Bank Transfers • Mobile Money</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GivingSection
