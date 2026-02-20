import { motion } from "framer-motion"
import { X, Calendar, Users, Star, MapPin, ArrowRight } from "lucide-react"

export default function BookingSheet({ trip, onClose }) {
  if (!trip) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center pointer-events-none">

      {/* 🌑 Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm pointer-events-auto"
      />

      {/* 📄 Sheet */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.35, ease: "easeOut" }} // 🔥 smoother than spring
        className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-t-[2.5rem] sm:rounded-[2.5rem] p-6 pb-8 shadow-2xl pointer-events-auto sm:mb-6 overflow-hidden border border-gray-100 dark:border-slate-800"
      >

        {/* Handle */}
        <div className="w-12 h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full mx-auto mb-6" />

        {/* Close */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-gray-50 dark:bg-slate-800 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition text-gray-500 dark:text-slate-300"
        >
          <X size={20} />
        </button>

        {/* 🏝️ Trip */}
        <div className="flex gap-4 mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gray-100 dark:bg-slate-800 overflow-hidden shrink-0">
            {trip.image ? (
              <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <MapPin size={24} />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center space-y-1">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white pr-8">
              Book {trip.title}
            </h3>

            <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Star size={14} className="fill-orange-400 text-orange-400" />
                {trip.rating || "New"}
              </span>

              <span>•</span>

              <span className="text-slate-800 dark:text-white font-bold">
                ₹{trip.price}
                <span className="text-slate-400 font-normal">/night</span>
              </span>
            </div>
          </div>
        </div>

        {/* 📅 Inputs */}
        <div className="grid grid-cols-2 gap-3 mb-8">

          <button className="p-4 rounded-2xl border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800 text-left hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-slate-700 transition group">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 group-hover:text-blue-600">
              <Calendar size={14} /> Dates
            </div>
            <span className="text-sm font-semibold text-slate-800 dark:text-white">
              Select dates
            </span>
          </button>

          <button className="p-4 rounded-2xl border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800 text-left hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-slate-700 transition group">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 group-hover:text-blue-600">
              <Users size={14} /> Guests
            </div>
            <span className="text-sm font-semibold text-slate-800 dark:text-white">
              1 Guest
            </span>
          </button>

        </div>

        {/* 🚀 Actions */}
        <div className="space-y-3">

          <motion.button 
            whileTap={{ scale: 0.97 }}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 text-white font-bold flex items-center justify-center gap-2"
          >
            Confirm Booking <ArrowRight size={18} />
          </motion.button>

          <button 
            onClick={onClose} 
            className="w-full py-3 rounded-xl text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-slate-800 transition"
          >
            Cancel
          </button>

        </div>

      </motion.div>
    </div>
  )
}
