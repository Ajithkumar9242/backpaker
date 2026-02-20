import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import TripCard from "../components/trips/TripCard"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, ArrowRight, Map } from "lucide-react"

export default function SavedTrips() {
  const { trips, savedTrips } = useSelector(state => state.trips)

  const saved = trips.filter(trip => savedTrips.includes(trip.id))

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-24 pt-6 px-4 sm:px-6 max-w-5xl mx-auto">
      
      {/* ❤️ Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-rose-50 dark:bg-rose-900/30 text-rose-500 rounded-2xl border border-rose-100 dark:border-rose-800 shadow-sm">
           <Heart size={24} fill="currentColor" className="opacity-90" />
        </div>
        <div>
           <h2 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Saved Trips</h2>
           <p className="text-sm font-medium text-slate-400 dark:text-gray-400">
             {saved.length} place{saved.length !== 1 && 's'} to visit
           </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {saved.length === 0 ? (
          /* 🧊 Empty State */
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6 relative group">
               <Heart size={40} className="text-gray-300 dark:text-gray-600 group-hover:text-rose-400 transition-colors duration-300" />
               <motion.div 
                 animate={{ scale: [1, 1.2, 1] }} 
                 transition={{ repeat: Infinity, duration: 2, repeatDelay: 1 }}
                 className="absolute top-0 right-0"
               >
                 <div className="w-6 h-6 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center shadow-md text-rose-500">
                    <Heart size={12} fill="currentColor" />
                 </div>
               </motion.div>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No saved trips yet</h3>
            <p className="text-slate-500 dark:text-gray-400 max-w-xs mx-auto mb-8 leading-relaxed">
              Collect your favorite destinations here to plan your perfect itinerary later.
            </p>

            <Link 
              to="/discover" 
              className="group flex items-center gap-2 px-8 py-3.5 bg-white dark:bg-gray-900 text-slate-800 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl font-bold text-sm shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-blue-500/30 transition-all"
            >
              Start Exploring <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        ) : (
          /* 🗺️ Grid Layout */
          <motion.div
            key="grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible" 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {saved.map(trip => (
                <motion.div
                  key={trip.id}
                  layout
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    visible: { opacity: 1, scale: 1 }
                  }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <TripCard trip={trip} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
