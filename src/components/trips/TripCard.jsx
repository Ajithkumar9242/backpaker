import React, { memo } from "react"
import { Link } from "react-router-dom"
import { Heart, MapPin, Star } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { saveTrip } from "../../features/trips/tripsSlice"

function TripCard({ trip }) {
  const dispatch = useDispatch()

  const saved = useSelector(state =>
    state.trips.savedTrips.includes(trip.id)
  )

  const handleSave = (e) => {
    e.preventDefault()
    dispatch(saveTrip(trip.id))
  }

  return (
    <div
      className="
        group relative rounded-[2rem] overflow-hidden
        bg-white border border-gray-100 shadow-sm
        dark:bg-slate-900 dark:border-slate-800
        hover:shadow-lg transition-all duration-300 will-change-transform
      "
    >
      {/* ❤️ Favorite */}
      <button
        onClick={handleSave}
        className="
          absolute top-4 right-4 z-20 p-2.5 rounded-full
          bg-white/80 backdrop-blur border border-white/50 shadow-sm
          dark:bg-slate-800 dark:border-slate-700
          hover:scale-105 active:scale-95 transition
        "
      >
        <Heart
          size={18}
          className={`transition-colors ${
            saved
              ? "text-rose-500 fill-rose-500"
              : "text-slate-400 dark:text-slate-500"
          }`}
        />
      </button>

      <Link to={`/trip/${trip.id}`} className="block">

        {/* 🖼️ Image */}
        <div className="relative h-52 w-full overflow-hidden bg-gray-100 dark:bg-slate-800">
          <img
            src={trip.image}
            alt={trip.title}
            loading="lazy"
            decoding="async"
            className="
              h-full w-full object-cover
              transition-transform duration-500 ease-out
              group-hover:scale-105
            "
          />

          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* ⭐ Rating */}
          <div className="absolute bottom-3 left-3 px-2 py-1 bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-lg flex items-center gap-1 shadow-sm">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-[11px] font-bold text-slate-800 dark:text-white">
              {trip.rating}
            </span>
          </div>
        </div>

        {/* 📝 Content */}
        <div className="p-5">
          <h3 className="
            font-bold text-base truncate
            text-slate-800 dark:text-white
            group-hover:text-blue-600 transition-colors
          ">
            {trip.title}
          </h3>

          <div className="
            flex items-center text-xs mt-1 mb-4
            text-slate-400 dark:text-slate-500
          ">
            <MapPin size={12} className="mr-1 text-blue-500/60" />
            {trip.location}
          </div>

          <div className="flex items-end justify-between border-t border-gray-50 dark:border-slate-800 pt-4">
            <div>
              <span className="text-[10px] uppercase text-slate-400">
                Per Person
              </span>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                ₹{trip.price.toLocaleString("en-IN")}
              </div>
            </div>

            <div className="
              px-4 py-2 rounded-xl text-xs font-bold
              bg-slate-50 text-blue-600
              dark:bg-slate-800 dark:text-blue-400
              group-hover:bg-blue-600 group-hover:text-white
              transition
            ">
              Details
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default memo(TripCard)
