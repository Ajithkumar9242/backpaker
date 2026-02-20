import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react"

export default function ImageGallery({ images = [] }) {
  const [index, setIndex] = useState(0)

  // ⚡ useCallback → prevents re-renders
  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % images.length)
  }, [images.length])

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  if (!images.length) return null

  return (
    <div className="relative group rounded-3xl overflow-hidden bg-slate-900 dark:bg-black shadow-xl aspect-[4/3] sm:aspect-video">

      {/* 🖼️ Image Slide (optimized animation) */}
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={images[index]}
          loading="lazy" // ⚡ performance boost
          initial={{ opacity: 0 }} // ❌ removed scale animation (laggy)
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }} // ⚡ faster
          className="h-full w-full object-cover select-none will-change-opacity"
        />
      </AnimatePresence>

      {/* 🌫️ Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none" />

      {/* 🧭 Controls */}
      <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        
        <button
          onClick={prev}
          className="p-3 rounded-full bg-white/20 dark:bg-black/30 backdrop-blur text-white border border-white/20 hover:bg-white/40 transition"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          onClick={next}
          className="p-3 rounded-full bg-white/20 dark:bg-black/30 backdrop-blur text-white border border-white/20 hover:bg-white/40 transition"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* 🔢 Indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-200 ${
              i === index
                ? "w-7 bg-white"
                : "w-1.5 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* 💎 Badge */}
      <div className="absolute top-4 right-4 bg-black/40 dark:bg-black/60 backdrop-blur px-3 py-1.5 rounded-xl border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
        <Maximize2 size={12} />
        View Gallery
      </div>

      {/* 🏷️ Counter */}
      <div className="absolute bottom-5 right-5 bg-black/60 backdrop-blur text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/10">
        {index + 1} / {images.length}
      </div>
    </div>
  )
}
