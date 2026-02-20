import { motion } from "framer-motion"

export default function SkeletonCard() {
  return (
    <div className="
      rounded-[2rem] overflow-hidden w-full h-full
      bg-white border border-gray-100 shadow-sm
      dark:bg-slate-900 dark:border-slate-700
    ">
      
      {/* 🖼️ Image Placeholder */}
      <div className="relative h-52 w-full overflow-hidden
        bg-slate-100 dark:bg-slate-800">

        {/* ⚡ Optimized shimmer (single layer, not heavy pulse) */}
        <div className="absolute inset-0 animate-shimmer" />

        {/* Rating Badge */}
        <div className="
          absolute bottom-3 left-3 w-12 h-6 rounded-lg
          bg-white/60 dark:bg-slate-700/60 backdrop-blur
        " />
      </div>

      {/* 📝 Content */}
      <div className="p-5 space-y-4">

        {/* Title */}
        <div className="h-5 w-3/4 rounded-lg
          bg-slate-200 dark:bg-slate-700" />

        {/* Location */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full
            bg-slate-200 dark:bg-slate-700" />
          <div className="h-3 w-1/3 rounded-lg
            bg-slate-200 dark:bg-slate-700" />
        </div>

        {/* Footer */}
        <div className="flex items-end justify-between pt-4
          border-t border-gray-50 dark:border-slate-700">

          <div className="space-y-2">
            <div className="h-2 w-12 rounded
              bg-slate-200 dark:bg-slate-700" />
            <div className="h-6 w-20 rounded-lg
              bg-slate-300 dark:bg-slate-600" />
          </div>

          <div className="w-16 h-8 rounded-xl
            bg-slate-200 dark:bg-slate-700" />
        </div>
      </div>
    </div>
  )
}
