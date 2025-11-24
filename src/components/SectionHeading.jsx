const SectionHeading = ({ title, subtitle, titleClass, subtitleClass }) => (
  <div className="text-center mb-15 space-y-1">
    <h2 className={titleClass || `text-5xl font-bold text-purple-900 mb-4 leading-tight`}>{title}</h2>
    {subtitle && <p className={subtitleClass || `text-xl text-purple-700 max-w-4xl mx-auto leading-relaxed`}>{subtitle}</p>}
  </div>
)

export default SectionHeading
