import React, { useState } from "react"
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion"
import { useNavigate } from "react-router-dom"
import Lottie from "lottie-react"
import animationData from "../assets/road-trip.json"

const slides = [
  {
    title: "Explore The World ✨",
    text: "Discover breathtaking destinations and hidden gems across the globe."
  },
  {
    title: "Plan Smart Trips 🧭",
    text: "AI-powered recommendations tailored to your travel style."
  },
  {
    title: "Book & Go ✈️",
    text: "Seamless booking experience with premium comfort."
  }
]

const variants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 }
}

export default function Onboarding() {
  const [index, setIndex] = useState(0)
  const navigate = useNavigate()

  // ✅ Parallax Motion Values
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-100, 100], [6, -6])
  const rotateY = useTransform(mouseX, [-100, 100], [-6, 6])

  const glowX = useTransform(mouseX, [-100, 100], [-30, 30])
  const glowY = useTransform(mouseY, [-100, 100], [-30, 30])

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window
    const x = e.clientX - innerWidth / 2
    const y = e.clientY - innerHeight / 2
    mouseX.set(x / 10)
    mouseY.set(y / 10)
  }

  const nextSlide = () => {
    if (index === slides.length - 1) {
      navigate("/home")
    } else {
      setIndex(i => i + 1)
    }
  }

  const prevSlide = () => {
    if (index > 0) setIndex(i => i - 1)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-700 to-slate-900 text-white px-6 relative overflow-hidden"
      style={{ fontFamily: "'Dancing Script', cursive" }}  // ✅ CURSIVE FONT
    >
      {/* ✅ Google Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;600;700&display=swap"
        rel="stylesheet"
      />

      {/* ✨ Animated Glow (Parallax) */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute top-[-120px] left-[-120px] w-80 h-80 bg-blue-400/30 rounded-full blur-3xl"
      />

      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl"
      />

      {/* 🌍 Content Card with Parallax Tilt */}
      <motion.div
        style={{ rotateX, rotateY }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="relative z-10 max-w-md w-full text-center"
      >
        {/* ✈️ Animation */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <Lottie animationData={animationData} loop className="w-72 mx-auto" />
        </motion.div>

        {/* 🪄 Slides */}
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-4xl font-bold leading-tight">
              {slides[index].title}
            </h1>

            <p className="text-sm text-blue-100 mt-3 font-sans">
              {slides[index].text}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* 🔘 Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {slides.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                scale: i === index ? 1.2 : 1,
                opacity: i === index ? 1 : 0.4
              }}
              className={`h-2 rounded-full ${
                i === index ? "w-6 bg-white" : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* 🎮 Controls */}
        <div className="flex gap-3 mt-8">
          {index > 0 && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={prevSlide}
              className="flex-1 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/20 text-sm font-sans"
            >
              Back
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={nextSlide}
            className="flex-1 py-3 rounded-xl bg-white text-slate-900 font-bold text-sm shadow-xl font-sans"
          >
            {index === slides.length - 1 ? "Start Journey 🚀" : "Next"}
          </motion.button>
        </div>

        {/* 🔐 Login */}
        <p className="text-xs text-blue-200 mt-6 font-sans">
          Already have an account?
        </p>

        <button
          onClick={() => navigate("/login")}
          className="text-xs underline mt-1 text-white/80 hover:text-white font-sans"
        >
          Login
        </button>
      </motion.div>
    </div>
  )
}
