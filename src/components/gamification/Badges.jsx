import { motion } from "framer-motion"

export default function Badges() {
  const badges = ["🌍 Explorer", "🏔 Adventurer", "🏖 Beach Lover"]

  return (
    <div className="flex flex-wrap gap-3">
      {badges.map((badge, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.08, duration: 0.25 }}
          whileHover={{ scale: 1.04 }}
          className="group relative cursor-default"
        >
          <div
            className="
              relative z-10 flex items-center gap-2 px-4 py-2 
              bg-white dark:bg-slate-800
              border border-gray-100 dark:border-slate-700
              rounded-full 
              shadow-sm dark:shadow-none
              hover:shadow-md hover:border-blue-200 dark:hover:border-blue-500/40
              transition-all duration-200
            "
          >
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {badge}
            </span>

            {/* Shine */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent transition-opacity duration-500 pointer-events-none" />
          </div>
        </motion.div>
      ))}

      {/* Locked Badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="
          px-4 py-2 
          border border-dashed border-gray-300 dark:border-slate-600
          rounded-full 
          text-xs font-semibold 
          text-gray-400 dark:text-slate-500 
          flex items-center gap-1 select-none
        "
      >
        <span>🔒</span> Next Badge
      </motion.div>
    </div>
  )
}
