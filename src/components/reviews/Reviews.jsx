import { useSelector } from "react-redux"
import { motion, AnimatePresence } from "framer-motion"
import { Star, User, MessageSquare } from "lucide-react"

export default function Reviews({ tripId }) {
  const reviews = useSelector(state => state.trips.reviews[tripId] || [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 } // ⚡ faster, smoother
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 8 }, // ⚡ lighter animation
    visible: { opacity: 1, y: 0 }
  }

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
      : null

  return (
    <div className="space-y-6">
      
      {/* 📊 Header */}
      <div className="flex items-center justify-between px-1">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
          Reviews
          <span className="text-sm font-medium text-slate-400 dark:text-slate-500">
            ({reviews.length})
          </span>
        </h3>

        {avgRating && (
          <div className="flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
            <Star size={16} className="fill-current" />
            {avgRating}
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {reviews.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="
              flex flex-col items-center justify-center py-12 px-4 rounded-[2rem]
              bg-gray-50 dark:bg-slate-900
              border border-dashed border-gray-200 dark:border-slate-700
            "
          >
            <div className="p-4 rounded-full shadow-sm mb-3 bg-white dark:bg-slate-800">
              <MessageSquare className="text-gray-300 dark:text-slate-600" size={24} />
            </div>

            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
              No reviews yet
            </p>

            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Be the first to share your journey!
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {reviews.map((r, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="
                  p-5 rounded-3xl transition-all duration-200
                  bg-white dark:bg-slate-900
                  border border-gray-100 dark:border-slate-800
                  shadow-sm hover:shadow-md dark:hover:shadow-none
                "
              >
                <div className="flex items-start gap-4">

                  {/* 👤 Avatar */}
                  <div className="
                    shrink-0 w-10 h-10 rounded-full flex items-center justify-center
                    bg-blue-50 dark:bg-blue-500/10
                    text-blue-600 dark:text-blue-400
                  ">
                    {r.user === "You" ? (
                      <User size={20} />
                    ) : (
                      <span className="text-sm font-bold">
                        {r.user?.charAt(0)}
                      </span>
                    )}
                  </div>

                  {/* 📝 Content */}
                  <div className="flex-1 min-w-0">

                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-bold text-slate-800 dark:text-white">
                        {r.user}
                      </p>

                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, index) => (
                          <Star
                            key={index}
                            size={12}
                            className={
                              index < r.rating
                                ? "text-amber-400 fill-amber-400"
                                : "text-gray-200 dark:text-slate-700 fill-gray-200 dark:fill-slate-700"
                            }
                          />
                        ))}
                      </div>
                    </div>

                    {/* Meta */}
                    <p className="text-[10px] font-medium uppercase tracking-wider mb-2 text-slate-400 dark:text-slate-500">
                      Recent Traveler
                    </p>

                    <p className="text-sm italic leading-relaxed text-slate-600 dark:text-slate-300">
                      "{r.comment}"
                    </p>

                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
