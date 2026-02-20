import { motion } from "framer-motion"
import { Crown, Check, Star, Zap, BarChart3, ShieldCheck, Gem } from "lucide-react"

export default function ProMembership() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1 }
  }

  return (
    <motion.div 
      className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-12 pt-6 px-4 max-w-lg mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      
      {/* 💎 Header */}
      <div className="text-center mb-8 space-y-2">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Pro Membership</h2>
        <p className="text-slate-500 dark:text-gray-400 text-sm">Elevate your travel experience</p>
      </div>

      {/* 💳 Premium Card Visualization */}
      <motion.div 
        whileHover={{ scale: 1.02, rotate: 1 }}
        className="relative h-56 rounded-3xl p-6 text-white shadow-2xl shadow-indigo-500/30 overflow-hidden mb-8 flex flex-col justify-between"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-800" />
        
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-32" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl -ml-10 -mb-10" />
        
        <div className="relative z-10 flex justify-between items-start">
          <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl border border-white/20">
            <Crown size={24} className="text-yellow-300 fill-yellow-300" />
          </div>
          <span className="font-mono text-xs opacity-60 tracking-widest">PREMIUM</span>
        </div>

        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-1 tracking-wide">Backpackr Pro</h3>
          <p className="text-indigo-200 text-sm font-medium flex items-center gap-2">
            <Gem size={14} /> Global Access Pass
          </p>
        </div>
      </motion.div>

      {/* ✅ Feature List */}
      <div className="space-y-4 mb-8">
        <h3 className="text-sm font-bold text-slate-900 dark:text-gray-200 uppercase tracking-wider ml-1 mb-4">Included Benefits</h3>
        
        {[
          { text: "Early access to flight deals", icon: <Zap size={18} />, color: "text-amber-500 bg-amber-50 dark:bg-amber-900/30" },
          { text: "Exclusive luxury stays", icon: <Star size={18} />, color: "text-purple-500 bg-purple-50 dark:bg-purple-900/30" },
          { text: "Priority 24/7 support", icon: <ShieldCheck size={18} />, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30" },
          { text: "Advanced trip analytics", icon: <BarChart3 size={18} />, color: "text-blue-500 bg-blue-50 dark:bg-blue-900/30" },
        ].map((feature, idx) => (
          <motion.div 
            key={idx}
            variants={itemVariants}
            className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-indigo-100 dark:hover:border-indigo-500/30 transition-colors"
          >
            <div className={`p-2.5 rounded-xl ${feature.color} shrink-0`}>
              {feature.icon}
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-700 dark:text-gray-200">{feature.text}</p>
            </div>
            <div className="bg-indigo-50 dark:bg-indigo-900/30 rounded-full p-1 text-indigo-600 dark:text-indigo-400">
                <Check size={14} strokeWidth={3} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* 🚀 Action Button */}
      <div className="space-y-4">
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full py-4 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-black font-bold text-lg shadow-xl shadow-slate-900/20 overflow-hidden group"
        >
            <span className="relative z-10 flex items-center justify-center gap-2">
               Go Pro Now <Zap size={20} className="fill-yellow-400 text-yellow-400" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
        </motion.button>
        
        <p className="text-center text-xs text-gray-400 dark:text-gray-500">
            Cancel anytime. Secure payment via Stripe.
        </p>
      </div>
    </motion.div>
  )
}
