import React from "react"
import Lottie from "lottie-react"
import { motion } from "framer-motion"
import animationData from "../assets/travel-animation.json"

export function Scene() {
  return (
    <div className="hidden md:flex w-full h-full items-center justify-center relative">

      {/* Radial premium glow */}
      <div className="absolute w-[500px] h-[500px] bg-blue-500/20 dark:bg-blue-500/10 rounded-full blur-[140px]" />

      {/* Subtle ring (depth effect) */}
      <div className="absolute w-[380px] h-[380px] border border-white/10 dark:border-white/5 rounded-full" />

      {/* Animated Lottie */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-[85%] max-w-[420px]"
      >
        <Lottie 
          animationData={animationData} 
          loop 
        />
      </motion.div>

      {/* Floating label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-10 text-center"
      >
        <p className="text-white/80 dark:text-white/70 text-xs tracking-widest uppercase">
          Smart Travel Experience
        </p>
      </motion.div>

    </div>
  )
}
