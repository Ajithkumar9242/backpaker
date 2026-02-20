import { useSelector, useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  MapPin,
  Calendar,
  ArrowRight,
  Ticket,
  Plane,
  Briefcase,
  Trash2
} from "lucide-react"
import { removeTrip } from "../features/trips/tripsSlice"

export default function MyTrips() {
  const dispatch = useDispatch()
  const { myTrips } = useSelector(state => state.trips)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const handleDelete = (tripId) => {
    dispatch(removeTrip(tripId))
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white pb-24 pt-6 px-4 sm:px-6 max-w-3xl mx-auto">

      {/* ✈️ Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-2xl">
          <Briefcase size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            My Trips
          </h2>
          <p className="text-sm text-slate-400 dark:text-gray-400">
            {myTrips.length} upcoming adventure{myTrips.length !== 1 && "s"}
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {myTrips.length === 0 ? (
          /* 🧊 Empty */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-6 relative">
              <Plane size={40} className="text-blue-500 dark:text-blue-300" />
            </div>

            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
              No bookings yet
            </h3>

            <p className="text-slate-500 dark:text-gray-400 max-w-xs mx-auto mb-8">
              It looks like you haven't booked any trips yet.
            </p>

            <Link
              to="/discover"
              className="flex items-center gap-2 px-8 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-black rounded-xl font-bold text-sm shadow-xl hover:scale-105 transition"
            >
              Start Exploring <ArrowRight size={16} />
            </Link>
          </motion.div>
        ) : (
          /* 🎫 Trips */
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            <AnimatePresence>
              {myTrips.map((trip, i) => (
                <motion.div
                  key={trip.id || i}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.25 }}
                  className="group bg-white dark:bg-gray-900 rounded-3xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md"
                >
                  <div className="flex gap-4 sm:gap-6">

                    {/* Image */}
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
                      {trip.image ? (
                        <img
                          src={trip.image}
                          alt={trip.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                          <MapPin size={24} />
                        </div>
                      )}

                      <div className="absolute top-2 left-2 bg-white/90 dark:bg-gray-800/90 px-2 py-0.5 rounded-full text-[10px] font-bold text-blue-600">
                        Upcoming
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                        {trip.title}
                      </h3>

                      <div className="space-y-2 mt-2">
                        <div className="flex items-center text-xs text-slate-500 dark:text-gray-400">
                          <MapPin size={14} className="mr-1.5 text-blue-500" />
                          {trip.location || "Unknown Destination"}
                        </div>

                        <div className="flex items-center text-xs text-slate-500 dark:text-gray-400">
                          <Calendar size={14} className="mr-1.5 text-blue-500" />
                          Oct 24 - Oct 28
                        </div>

                        {/* Buttons Row */}
                        <div className="flex items-center gap-2 pt-3">
                          <Link
                            to={`/trip/${trip.id}`}
                            className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-900 px-3 py-1.5 rounded-lg hover:scale-105 transition"
                          >
                            View Details
                          </Link>

                          <button className="p-1.5 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-400 hover:text-slate-800 transition">
                            <Ticket size={14} />
                          </button>

                          {/* 🗑 Delete Button */}
                          <motion.button
                            whileTap={{ scale: 0.85 }}
                            onClick={() => handleDelete(trip.id)}
                            className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 dark:bg-red-900/30 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 transition text-xs font-bold"
                          >
                            <Trash2 size={14} />
                            Cancel
                          </motion.button>
                        </div>
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
