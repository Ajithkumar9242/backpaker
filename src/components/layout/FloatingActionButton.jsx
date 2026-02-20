// import { motion } from "framer-motion"
// import { Plus } from "lucide-react"
// import { useNavigate } from "react-router-dom"

// export default function FloatingActionButton() {
//   const navigate = useNavigate()

//   return (
//     <motion.button
//       whileHover={{ scale: 1.08, y: -2 }}
//       whileTap={{ scale: 0.92 }}
//       transition={{ type: "spring", stiffness: 400, damping: 17 }}
//       onClick={() => navigate("/discover")}
//       className="
//         fixed bottom-24 md:bottom-8
//         left-1/2 -translate-x-1/2
//         z-50
//         w-16 h-16
//         rounded-2xl
//         bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600
//         text-white
//         shadow-[0_20px_50px_-10px_rgba(79,70,229,0.7)]
//         flex items-center justify-center
//         relative overflow-hidden
//       "
//     >
//       {/* ✨ Glow Layer */}
//       <motion.div
//         animate={{ opacity: [0.4, 0.8, 0.4] }}
//         transition={{ duration: 2.5, repeat: Infinity }}
//         className="
//           absolute inset-0
//           bg-gradient-to-br from-white/20 to-transparent
//           blur-xl
//         "
//       />

//       {/* 💥 Ripple on Tap */}
//       <motion.div
//         initial={false}
//         whileTap={{ scale: 1.8, opacity: 0 }}
//         transition={{ duration: 0.4 }}
//         className="
//           absolute w-16 h-16
//           rounded-2xl
//           bg-white/30
//         "
//       />

//       {/* ➕ Icon */}
//       <Plus size={26} strokeWidth={2.5} className="relative z-10" />
//     </motion.button>
//   )
// }
