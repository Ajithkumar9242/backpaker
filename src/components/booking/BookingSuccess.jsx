import { motion } from "framer-motion"
import { Check, MapPin, Calendar, Home } from "lucide-react"
import { Link } from "react-router-dom"

export default function BookingSuccess() {

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        staggerChildren: 0.12,
        delayChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 dark:bg-slate-950 px-4">
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl shadow-blue-900/10 overflow-hidden relative border border-gray-100 dark:border-slate-800"
      >

        {/* 🎊 TOP */}
        <div className="bg-gradient-to-br from-green-400 to-emerald-600 p-8 text-center relative overflow-hidden">

          <div className="absolute top-0 left-0 w-32 h-32 bg-white/20 rounded-full -ml-10 -mt-10 blur-xl" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/20 rounded-full -mr-5 -mb-5 blur-xl" />

          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-900/20"
          >
            <Check size={40} className="text-emerald-500 stroke-[3]" />
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white tracking-tight">
            You're all set!
          </motion.h2>

          <motion.p variants={itemVariants} className="text-green-50 text-sm font-medium opacity-90">
            Booking ID: #TRIP-8829
          </motion.p>
        </div>

        {/* 🎫 DETAILS */}
        <div className="p-6 space-y-6">

          <motion.div variants={itemVariants} className="text-center space-y-2">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              A confirmation email has been sent to your inbox. Get ready for your adventure!
            </p>
          </motion.div>

          <motion.div 
            variants={itemVariants} 
            className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-4 border border-gray-100 dark:border-slate-700 space-y-3"
          >

            <div className="flex items-center gap-3">
              <div className="p-2 bg-white dark:bg-slate-700 rounded-xl shadow-sm text-blue-500">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Destination</p>
                <p className="text-sm font-bold text-slate-800 dark:text-white">Trip Destination</p>
              </div>
            </div>

            <div className="h-px bg-gray-200 dark:bg-slate-700" />

            <div className="flex items-center gap-3">
              <div className="p-2 bg-white dark:bg-slate-700 rounded-xl shadow-sm text-orange-500">
                <Calendar size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Status</p>
                <p className="text-sm font-bold text-green-600">Confirmed</p>
              </div>
            </div>

          </motion.div>

          {/* 🚀 ACTIONS */}
          <motion.div variants={itemVariants} className="space-y-3 pt-2">

            <Link 
              to="/my-trips" 
              className="block w-full py-4 rounded-xl bg-slate-900 text-white font-bold text-center shadow-lg shadow-slate-900/20 hover:scale-[1.02] hover:bg-slate-800 transition-all"
            >
              View My Trips
            </Link>
            
            <Link 
              to="/home" 
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-slate-500 dark:text-slate-400 font-semibold hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Home size={16} /> Return Home
            </Link>

          </motion.div>

        </div>
      </motion.div>
    </div>
  )
}
