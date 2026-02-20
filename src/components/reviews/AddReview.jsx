import { useState } from "react"
import { useDispatch } from "react-redux"
import { addReview } from "../../features/trips/tripsSlice"
import { motion } from "framer-motion"
import { Send, PenLine, MessageSquareQuote } from "lucide-react"
import StarRating from "./StarRating"

export default function AddReview({ tripId }) {
  const dispatch = useDispatch()
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")

  const submit = () => {
    if (!comment.trim()) return

    dispatch(
      addReview({
        tripId,
        review: { user: "You", rating, comment }
      })
    )
    setComment("")
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="
        rounded-[2rem] p-6 space-y-5
        bg-white dark:bg-slate-900
        border border-gray-100 dark:border-slate-800
        shadow-sm
      "
    >
      {/* ✍️ Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="
            p-2 rounded-xl
            bg-blue-50 dark:bg-blue-500/10
            text-blue-600 dark:text-blue-400
          ">
            <PenLine size={18} />
          </div>

          <h3 className="text-base font-bold text-slate-800 dark:text-white">
            Write a review
          </h3>
        </div>

        <div className="
          flex items-center gap-1.5 px-3 py-1 rounded-full
          bg-gray-50 dark:bg-slate-800
          border border-gray-100 dark:border-slate-700
        ">
          <MessageSquareQuote size={14} className="text-slate-400" />
          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Feedback
          </span>
        </div>
      </div>

      {/* ⭐ Rating */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
          Rating
        </label>

        <div className="
          p-3 rounded-2xl flex justify-center
          bg-gray-50/60 dark:bg-slate-800
          border border-gray-100 dark:border-slate-700
        ">
          <StarRating rating={rating} setRating={setRating} />
        </div>
      </div>

      {/* 💬 Textarea */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">
          Your Experience
        </label>

        <textarea
          value={comment}
          onChange={e => setComment(e.target.value)}
          placeholder="How was the view? What made this trip special?"
          className="
            w-full p-4 rounded-2xl text-sm resize-none min-h-[120px]
            bg-gray-50 dark:bg-slate-800
            border border-gray-200 dark:border-slate-700
            text-slate-700 dark:text-slate-200
            placeholder:text-gray-400 dark:placeholder:text-slate-500
            focus:bg-white dark:focus:bg-slate-900
            focus:outline-none focus:ring-2 focus:ring-blue-500/20
            focus:border-blue-500
            transition-all
          "
        />
      </div>

      {/* 🔘 Button */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={submit}
        disabled={!comment.trim()}
        className="
          w-full py-4 rounded-xl font-bold text-sm
          flex items-center justify-center gap-2
          transition-all

          bg-slate-900 dark:bg-white
          text-white dark:text-slate-900

          hover:bg-slate-800 dark:hover:bg-gray-200

          disabled:opacity-50 disabled:grayscale
        "
      >
        <Send size={16} className={comment.trim() ? "translate-x-0.5" : ""} />
        Submit Review
      </motion.button>

      <p className="text-center text-[10px] text-slate-400 dark:text-slate-500 font-medium italic">
        Help other travelers by sharing your honest opinion
      </p>
    </motion.div>
  )
}
