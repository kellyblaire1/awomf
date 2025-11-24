import { missionStatements } from '../content'

const noteColors = [
  'bg-[#fff5d1] text-[#7c5200]',
  'bg-[#e5f0ff] text-[#0f3d7a]',
  'bg-[#ffe8f1] text-[#7a1341]',
  'bg-[#e3fff4] text-[#0b5345]',
  'bg-[#f0e9ff] text-[#3b2f66]',
]

const MissionStrip = () => (
  <section className="relative px-4 py-20 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800">
    {/* Geometric elements */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-10 left-10 w-24 h-6 bg-gradient-to-r from-slate-500 to-slate-600 rotate-45 opacity-40 shadow-lg"></div>
      <div className="absolute top-20 right-20 w-16 h-16 bg-gradient-to-br from-slate-600 to-slate-700 transform skew-x-12 opacity-30 shadow-md"></div>
      <div className="absolute bottom-20 left-20 w-20 h-8 bg-gradient-to-l from-slate-400 to-slate-500 -rotate-12 opacity-50 shadow-lg"></div>
      <div className="absolute bottom-10 right-10 w-12 h-12 bg-gradient-to-t from-slate-700 to-slate-800 transform skew-y-6 opacity-60 shadow-md"></div>
      <div className="absolute top-1/2 left-1/4 w-18 h-18 bg-gradient-to-bl from-slate-500 to-slate-600 rotate-30 opacity-20 shadow-lg"></div>
      <div className="absolute top-1/3 right-1/3 w-14 h-14 bg-gradient-to-tr from-slate-600 to-slate-700 -rotate-45 opacity-40 shadow-md"></div>
    </div>
    <div className="mx-auto max-w-6xl rounded-[36px] border border-slate-200 bg-slate-900 p-10 shadow-[0_25px_60px_rgba(15,23,42,0.08)]">
      <div className="flex flex-wrap items-center justify-center gap-6">
        {missionStatements.map((statement, index) => (
          <div
            key={statement}
            className={`w-full max-w-[220px] rounded-[28px] border border-white/70 px-6 py-5 text-center text-sm font-semibold shadow-[0_15px_25px_rgba(15,23,42,0.15)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_35px_rgba(15,23,42,0.2)] ${noteColors[index % noteColors.length]}`}
            style={{
              transform: `rotate(${(index % 2 === 0 ? -1.5 : 1.5)}deg)`,
            }}
          >
            <div className="mx-auto mb-3 h-2 w-12 rounded-full bg-slate-900/10" />
            {statement}
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default MissionStrip
