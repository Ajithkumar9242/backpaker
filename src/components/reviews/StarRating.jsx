import { Star } from "lucide-react"
import { motion } from "framer-motion"

export default function StarRating({ rating, setRating }) {
  return (
    <div className="flex items-center gap-2 p-1">

      {[1, 2, 3, 4, 5].map((star) => (
        <motion.button
          key={star}
          type="button"
          whileHover={{ scale: 1.1 }} // ⚡ reduced (was 1.2 + rotate)
          whileTap={{ scale: 0.92 }}
          onClick={() => setRating(star)}
          className="relative focus:outline-none"
        >
          <Star
            size={26} // ⚡ slightly smaller → smoother
            className={`
              transition-all duration-200
              ${
                star <= rating
                  ? "text-amber-400 fill-amber-400"
                  : "text-gray-300 dark:text-slate-600 fill-transparent hover:text-gray-400 dark:hover:text-slate-400"
              }
            `}
            strokeWidth={star <= rating ? 1.5 : 2}
          />

          {/* ✨ Optimized glow (NO blur = no lag) */}
          {star === rating && (
            <motion.span
              layoutId="star-glow"
              className="absolute inset-0 rounded-full bg-amber-400/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
          )}
        </motion.button>
      ))}

      {/* 🏷️ Label */}
      <motion.span
        key={rating}
        initial={{ opacity: 0, x: 4 }}
        animate={{ opacity: 1, x: 0 }}
        className="ml-3 text-xs font-bold uppercase tracking-widest min-w-[60px]
                   text-slate-400 dark:text-slate-500"
      >
        {rating === 5
          ? "Perfect"
          : rating === 4
          ? "Great"
          : rating === 3
          ? "Good"
          : rating === 2
          ? "Fair"
          : "Poor"}
      </motion.span>
    </div>
  )
}
