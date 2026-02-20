import { useState } from "react"
import { useParams, Link } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { bookTrip } from "../features/trips/tripsSlice"
import { motion } from "framer-motion"
import { Calendar, Users, Moon, ChevronLeft, Minus, Plus, CreditCard, MapPin } from "lucide-react"

import DatePickerModal from "../components/booking/DatePickerModal"
import BookingSuccess from "../components/booking/BookingSuccess"

export default function Booking() {
  const { id } = useParams()
  const dispatch = useDispatch()

  const trip = useSelector(state =>
    state.trips.trips.find(t => t.id === id)
  )

  const [showDates, setShowDates] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [guests, setGuests] = useState(1)
  const [nights, setNights] = useState(2)

  if (!trip) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
      <div className="animate-pulse flex flex-col items-center">
        <div className="h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded-full mb-4"></div>
        <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
      </div>
    </div>
  )

  const subtotal = trip.price * nights
  const guestFee = guests * 50
  const total = subtotal + guestFee

  if (confirmed) return <BookingSuccess />

  const handleConfirm = () => {
    dispatch(bookTrip(trip.id))
    setConfirmed(true)
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white pb-24 sm:py-8 px-4"
    >
      <div className="max-w-xl mx-auto space-y-6">
        
        {/* 🧾 Header */}
        <div className="flex items-center gap-3 pt-2">
          <Link to={`/trip/${id}`} className="p-2 rounded-full hover:bg-white dark:hover:bg-gray-800 hover:shadow-sm transition text-gray-600 dark:text-gray-400">
            <ChevronLeft size={24} />
          </Link>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Confirm and pay</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              Complete your reservation
            </p>
          </div>
        </div>

        {/* 🏝 Trip Card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 flex gap-4">
          <div className="w-24 h-24 shrink-0 rounded-2xl bg-gray-100 dark:bg-gray-700 overflow-hidden">
             {trip.image ? (
               <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
             ) : (
               <div className="w-full h-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-500 dark:text-blue-300">
                 <MapPin size={24} />
               </div>
             )}
          </div>
          
          <div className="flex-1 space-y-1">
            <h3 className="font-bold text-gray-800 dark:text-white line-clamp-2">{trip.title}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <MapPin size={12} /> {trip.location || "Unknown Location"}
            </p>
            <div className="flex items-center gap-1 pt-2">
               <span className="text-lg font-bold text-blue-600">₹{trip.price}</span>
               <span className="text-xs text-gray-400 dark:text-gray-500">/ night</span>
            </div>
          </div>
        </div>

        {/* ⚙️ Config */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white ml-1">Your Trip</h3>

          {/* 📅 Dates */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowDates(true)}
            className="w-full bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between group hover:border-blue-500 hover:ring-1 hover:ring-blue-500/20 transition"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition">
                <Calendar size={20} />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-400 dark:text-gray-500 uppercase">Dates</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-white">Select Check-in</p>
              </div>
            </div>
            <p className="text-blue-600 font-semibold text-sm">Edit</p>
          </motion.button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* 👥 Guests */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                 <Users size={18} className="text-gray-400 dark:text-gray-500" />
                 <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Guests</span>
              </div>
              
              <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-xl p-1">
                <button
                  onClick={() => setGuests(g => Math.max(1, g - 1))}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-300"
                  disabled={guests <= 1}
                >
                  <Minus size={14} />
                </button>
                <span className="font-bold text-gray-800 dark:text-white w-8 text-center">{guests}</span>
                <button
                  onClick={() => setGuests(g => g + 1)}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-300"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* 🌙 Nights */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                 <Moon size={18} className="text-gray-400 dark:text-gray-500" />
                 <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Nights</span>
              </div>
              
              <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-xl p-1">
                <button
                  onClick={() => setNights(n => Math.max(1, n - 1))}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-300"
                  disabled={nights <= 1}
                >
                  <Minus size={14} />
                </button>
                <span className="font-bold text-gray-800 dark:text-white w-8 text-center">{nights}</span>
                <button
                  onClick={() => setNights(n => n + 1)}
                  className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-300"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* 💰 Price */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Price details</h3>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>₹{trip.price} x {nights} nights</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Guest service fee (x{guests})</span>
              <span>₹{guestFee}</span>
            </div>
            
            <div className="my-4 border-t border-dashed border-gray-200 dark:border-gray-700"></div>
            
            <div className="flex justify-between">
              <span className="font-bold text-gray-900 dark:text-white">Total</span>
              <span className="font-bold text-blue-600 text-xl">₹{total}</span>
            </div>
          </div>
        </div>

        {/* ✅ Button */}
        <div>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleConfirm}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg"
          >
            Confirm Booking
          </motion.button>

          <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-3">
            You won't be charged yet
          </p>
        </div>

      </div>

      {showDates && <DatePickerModal
  onClose={() => setShowDates(false)}
  onSave={({ startDate, endDate, nights }) => {
    setNights(nights)
    console.log(startDate, endDate, nights)
  }}
/>

}
    </motion.div>
  )
}
