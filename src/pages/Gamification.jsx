import Badges from "../components/gamification/Badges"
import StatsCards from "../components/gamification/StatsCards"
import { motion } from "framer-motion"
import { Trophy, Star, Sparkles, Target } from "lucide-react"

export default function Gamification() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  return (
    <motion.div 
      className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white pb-24 pt-6 px-4 max-w-2xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      
      {/* 🏆 Header */}
      <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 text-amber-600 dark:text-amber-300 rounded-2xl shadow-sm border border-amber-50 dark:border-amber-900/30">
          <Trophy size={32} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
            Achievements
          </h2>
          <p className="text-sm font-medium text-slate-400 dark:text-gray-400">
            Track your travel milestones
          </p>
        </div>
      </motion.div>

      {/* 📊 Stats */}
      <motion.div variants={itemVariants} className="mb-8">
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-xs font-bold text-slate-400 dark:text-gray-500 uppercase tracking-wider">
            Overview
          </h3>
        </div>
        <StatsCards />
      </motion.div>

      {/* 🏅 Badges */}
      <motion.div 
        variants={itemVariants} 
        className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 shadow-sm border border-gray-100 dark:border-gray-800 mb-6 relative overflow-hidden"
      >
        <div className="flex items-center gap-2 mb-6 border-b border-gray-50 dark:border-gray-800 pb-4">
          <div className="p-1.5 bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-lg">
            <Star size={18} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            Badges Earned
          </h3>
        </div>
        
        <div className="relative z-10">
          <Badges />
        </div>
      </motion.div>

      {/* ✨ Motivation */}
      <motion.div
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        className="relative overflow-hidden rounded-3xl p-6 bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-xl shadow-indigo-200 dark:shadow-none"
      >
        <div className="relative z-10 flex items-start gap-4">
          <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
            <Sparkles size={24} className="text-yellow-300 fill-yellow-300" />
          </div>
          <div>
            <h4 className="font-bold text-lg mb-1">Unlock Rare Badges</h4>
            <p className="text-indigo-100 text-sm opacity-90 font-medium">
              Keep exploring new destinations to level up your traveler rank!
            </p>
          </div>
        </div>
        
        {/* Decorations */}
        <div className="absolute -right-6 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-4 right-4 opacity-10 rotate-12">
          <Target size={64} />
        </div>
      </motion.div>

    </motion.div>
  )
}
