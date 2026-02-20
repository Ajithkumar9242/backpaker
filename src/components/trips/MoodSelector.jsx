import { motion } from "framer-motion"
import { Coffee, Rocket, Crown, Wallet, Leaf, Sparkles } from "lucide-react"

const moods = [
  { id: "Relax", icon: <Coffee size={14} /> },
  { id: "Adventure", icon: <Rocket size={14} /> },
  { id: "Luxury", icon: <Crown size={14} /> },
  { id: "Budget", icon: <Wallet size={14} /> },
  { id: "Nature", icon: <Leaf size={14} /> },
]

export default function MoodSelector({ mood, setMood }) {
  return (
    <div className="relative">
      
      {/* 🧭 Header */}
      <div className="flex items-center gap-2 mb-3 px-1">
        <Sparkles size={14} className="text-blue-500" />
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
          Choose your vibe
        </span>
      </div>

      {/* 🎢 Scroll Container */}
      <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar -mx-1 px-1 scroll-smooth">
        {moods.map((m) => {
          const isActive = mood === m.id

          return (
            <button
              key={m.id}
              onClick={() => setMood(m.id)}
              className={`
                relative flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-bold whitespace-nowrap border
                transition-all duration-200
                ${
                  isActive
                    ? "bg-slate-900 text-white border-slate-900 shadow-md dark:bg-white dark:text-slate-900 dark:border-white"
                    : "bg-white text-slate-500 border-gray-100 hover:border-blue-200 hover:text-slate-800 shadow-sm dark:bg-slate-900 dark:text-slate-400 dark:border-slate-700 dark:hover:text-white"
                }
              `}
            >
              {/* ⚡ Active Background (lighter animation) */}
              {isActive && (
                <motion.div
                  layoutId="activeMood"
                  className="absolute inset-0 rounded-2xl -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}

              {/* Icon */}
              <span
                className={`transition-colors ${
                  isActive
                    ? "text-blue-400 dark:text-blue-500"
                    : "text-slate-400 group-hover:text-blue-500"
                }`}
              >
                {m.icon}
              </span>

              {/* Label */}
              <span className="tracking-wide">{m.id}</span>
            </button>
          )
        })}
      </div>

      {/* 🌫️ Edge Fade (dark fixed) */}
      <div className="absolute right-0 top-8 bottom-4 w-12 bg-gradient-to-l from-gray-50 dark:from-slate-950 to-transparent pointer-events-none" />
    </div>
  )
}
