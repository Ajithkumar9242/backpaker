import { motion } from "framer-motion"
import { Map, Globe, Award } from "lucide-react"

export default function StatsCards() {
  const stats = [
    { label: "Trips", value: 12 },
    { label: "Countries", value: 5 },
    { label: "Badges", value: 3 },
  ]

  const getStatAssets = (label) => {
    switch (label) {
      case "Trips": return { icon: <Map size={20} />, color: "text-blue-500 bg-blue-50 dark:bg-blue-500/10 dark:text-blue-400" }
      case "Countries": return { icon: <Globe size={20} />, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400" }
      case "Badges": return { icon: <Award size={20} />, color: "text-amber-500 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-400" }
      default: return { icon: <Map size={20} />, color: "text-gray-500 bg-gray-50 dark:bg-slate-700 dark:text-gray-300" }
    }
  }

  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      {stats.map((stat, i) => {
        const { icon, color } = getStatAssets(stat.label)

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.25 }}
            whileHover={{ scale: 1.03 }}
            className="
              flex flex-col items-center justify-center p-4 
              bg-white dark:bg-slate-800
              rounded-2xl 
              shadow-sm dark:shadow-none
              border border-gray-100 dark:border-slate-700
              hover:shadow-md dark:hover:border-blue-500/30
              transition-all duration-200
            "
          >
            {/* Icon */}
            <div className={`p-2.5 rounded-full mb-3 ${color}`}>
              {icon}
            </div>

            {/* Value */}
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
              {stat.value}
            </h3>

            {/* Label */}
            <p className="text-xs font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider mt-1">
              {stat.label}
            </p>
          </motion.div>
        )
      })}
    </div>
  )
}
