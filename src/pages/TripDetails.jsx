import { useParams, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import {
  MapPin,
  Star,
  ChevronLeft,
  Share2,
  Heart,
  ShieldCheck
} from "lucide-react"

import ImageGallery from "../components/trips/ImageGallery"
import Reviews from "../components/reviews/Reviews"
import AddReview from "../components/reviews/AddReview"

export default function TripDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const trip = useSelector(state =>
    state.trips.trips.find(t => t.id === id)
  )

  /* 🧊 Loading / fallback */
  if (!trip) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gray-200 dark:bg-slate-800"></div>
          <div className="h-4 w-40 bg-gray-200 dark:bg-slate-800 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">

      {/* 🔙 Sticky Header */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition"
        >
          <ChevronLeft size={24} className="text-slate-800 dark:text-white" />
        </button>

        <div className="flex gap-2">
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-slate-800 dark:text-white transition">
            <Share2 size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-slate-800 dark:text-white transition">
            <Heart size={20} />
          </button>
        </div>
      </div>

      {/* 📄 Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-[160px] md:pb-12">

        {/* 🖼 Gallery */}
        <div className="rounded-2xl overflow-hidden shadow-sm mb-8">
          <ImageGallery images={[trip.image, trip.image, trip.image]} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* LEFT */}
          <div className="lg:col-span-2 space-y-8">

            {/* Title */}
            <div className="space-y-2 border-b border-gray-100 dark:border-slate-800 pb-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                {trip.title}
              </h2>

              <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1 font-medium text-slate-900 dark:text-white">
                  <Star size={16} className="fill-slate-900 dark:fill-white" />
                  {trip.rating}
                </span>

                <span>·</span>

                <span className="flex items-center gap-1 underline cursor-pointer hover:text-blue-600">
                  <MapPin size={16} />
                  {trip.location}
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                About this trip
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Enjoy a premium stay in{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {trip.location}
                </span>.
                Perfect for solo travelers and explorers who love comfort,
                views, and unforgettable moments.
              </p>
            </div>

            {/* Cancellation Badge */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800">
              <ShieldCheck size={24} className="text-blue-600" />
              <div>
                <p className="font-bold text-sm text-slate-900 dark:text-white">
                  Free cancellation
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Cancel up to 48 hours before your trip for a full refund.
                </p>
              </div>
            </div>

            {/* Reviews */}
            <div className="pt-8 border-t border-gray-100 dark:border-slate-800">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                Reviews
              </h3>

              <Reviews tripId={trip.id} />

              <div className="mt-6">
                <AddReview tripId={trip.id} />
              </div>
            </div>
          </div>

          {/* RIGHT DESKTOP CARD */}
          <div className="hidden lg:block">
            <div className="sticky top-24 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900">

              <div className="flex justify-between items-end mb-6">
                <div>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">
                    ₹{trip.price}
                  </span>
                  <span className="text-slate-500 text-sm"> / night</span>
                </div>

                <div className="flex items-center gap-1 text-sm font-semibold text-slate-900 dark:text-white">
                  <Star size={14} className="fill-slate-900 dark:fill-white" />
                  {trip.rating}
                </div>
              </div>

              <button
                onClick={() => navigate(`/booking/${trip.id}`)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold hover:scale-[1.02] active:scale-[0.98] transition"
              >
                Reserve
              </button>

              <p className="text-center text-xs text-gray-400 mt-4">
                You won't be charged yet
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 📱 MOBILE RESERVE BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
        <div className="flex items-center justify-between px-4 py-3 bg-white/90 dark:bg-slate-950/90 backdrop-blur-xl border-t border-gray-200 dark:border-slate-800 shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.1)]">

          {/* 💰 Price */}
          <div className="flex flex-col">
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              ₹{trip.price}
            </span>
            <span className="text-xs text-slate-500 underline">
              Oct 24 - 28
            </span>
          </div>

          {/* 🚀 Button */}
          <button
            onClick={() => navigate(`/booking/${trip.id}`)}
            className="px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold shadow-lg active:scale-[0.98] transition"
          >
            Reserve
          </button>
        </div>

        {/* ✅ Safe area for iPhone */}
        <div className="h-[env(safe-area-inset-bottom)] bg-white dark:bg-slate-950" />
      </div>
    </div>
  )
}
