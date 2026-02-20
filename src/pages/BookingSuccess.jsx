import { motion } from "framer-motion"
import { Check, MapPin, Ticket } from "lucide-react"
import { Link } from "react-router-dom"

export default function BookingSuccess() {
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3 
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 bg-gray-50/50 dark:bg-gray-950">
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white dark:bg-gray-900 w-full max-w-sm rounded-[2rem] shadow-2xl shadow-blue-900/10 p-8 text-center relative overflow-hidden border border-gray-100 dark:border-gray-800"
      >
        {/* Decorative */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-600" />
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-50 dark:bg-blue-900/20 rounded-full blur-2xl opacity-60 pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-green-50 dark:bg-green-900/20 rounded-full blur-2xl opacity-60 pointer-events-none" />

        {/* 🎉 Icon */}
        <motion.div 
          variants={itemVariants}
          className="mx-auto w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 relative"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-16 h-16 bg-gradient-to-tr from-green-400 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-green-200 dark:shadow-none"
          >
            <Check size={36} className="text-white stroke-[3]" />
          </motion.div>
          
          <motion.div 
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-green-400/20 rounded-full"
          />
        </motion.div>

        {/* 📝 Text */}
        <motion.div variants={itemVariants} className="space-y-2 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Booking Confirmed!
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Your trip has been successfully scheduled. <br/> 
            Pack your bags, adventure awaits!
          </p>
        </motion.div>

        {/* 🎫 Ticket */}
        <motion.div 
          variants={itemVariants}
          className="bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-4 mb-8 flex items-center justify-between text-left"
        >
            <div className="flex items-center gap-3">
                <div className="p-2 bg-white dark:bg-gray-700 rounded-xl shadow-sm text-blue-600 dark:text-blue-300">
                    <Ticket size={20} />
                </div>
                <div>
                    <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase">
                      Status
                    </p>
                    <p className="text-sm font-bold text-gray-800 dark:text-white">
                      Confirmed
                    </p>
                </div>
            </div>

            <div className="h-8 w-[1px] bg-gray-200 dark:bg-gray-700" />

            <div className="pr-2">
                <MapPin size={20} className="text-gray-300 dark:text-gray-500" />
            </div>
        </motion.div>

        {/* 🚀 Buttons */}
        <motion.div variants={itemVariants}>
          <Link 
            to="/my-trips" 
            className="block w-full py-4 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-black font-bold text-sm shadow-xl shadow-gray-900/20 dark:shadow-none hover:bg-gray-800 dark:hover:bg-gray-200 transition"
          >
            View My Trips
          </Link>
          
          <Link 
            to="/" 
            className="mt-4 block text-xs font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition"
          >
            Back to Home
          </Link>
        </motion.div>

      </motion.div>
    </div>
  )
}
