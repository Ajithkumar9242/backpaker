import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { useDispatch } from "react-redux"
import { loginSuccess } from "../features/auth/authSlice"

import { Scene } from "./Scene"
import ErrorBoundary from "./ErrorBoundary"
import { Mail, Lock, Plane, Chrome, Facebook } from "lucide-react"

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)

  const handleLogin = () => {
    if (!email || !password) {
      setError("Please enter email & password")
      return
    }

    const fakeUser = {
      name: email.split("@")[0],
      email,
      avatar: null
    }

    dispatch(loginSuccess(fakeUser))
    navigate("/home")
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-gray-950 dark:via-gray-900 dark:to-black flex items-center justify-center p-4 md:p-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-5xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-[2rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col md:flex-row border border-white/40 dark:border-gray-800"
      >

        {/* LEFT */}
        <div className="flex-1 p-8 md:p-14 flex flex-col justify-center">

          <div className="mb-6">
            <h1 className="text-xl font-black text-blue-600 tracking-wide">
              Backpacker
            </h1>
          </div>

          <header className="mb-8">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
              Welcome Back 👋
            </h2>
            <p className="text-slate-500 dark:text-gray-400 text-sm mt-2">
              Explore the world with immersive travel AI
            </p>
          </header>

          <div className="space-y-3 max-w-md">

            <InputField
              icon={<Mail size={18} />}
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />

            <InputField
              icon={<Lock size={18} />}
              placeholder="Password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />

            {error && (
              <p className="text-red-500 text-xs">{error}</p>
            )}

            <button
              onClick={handleLogin}
              className="relative w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-bold rounded-xl group mt-3 hover:scale-[1.02]"
            >
              <span className="relative z-10 text-xs tracking-widest uppercase">
                Login
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-400 opacity-0 group-hover:opacity-100 blur-xl transition" />
            </button>

            {/* Divider */}
            <div className="relative py-6 flex items-center gap-4">
              <div className="flex-1 h-[1px] bg-slate-200 dark:bg-gray-700" />
              <span className="text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase">
                Or social login
              </span>
              <div className="flex-1 h-[1px] bg-slate-200 dark:bg-gray-700" />
            </div>

            {/* Social */}
            <div className="grid grid-cols-2 gap-3">
              <SocialBtn icon={<Chrome size={16} />} label="Google" />
              <SocialBtn icon={<Facebook size={16} />} label="Facebook" />
            </div>

          </div>

          {/* <p className="mt-8 text-xs text-slate-400 dark:text-gray-500 font-bold uppercase">
            No account?
            <Link to="/register" className="text-blue-600 ml-2">
              Register Now
            </Link>
          </p> */}
        </div>

        {/* RIGHT */}
        <div className="hidden md:flex flex-1 bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400 m-4 rounded-[2rem]">
          <ErrorBoundary>
            <Scene />
          </ErrorBoundary>
        </div>

      </motion.div>
    </div>
  )
}

function InputField({ icon, placeholder, type = "text", value, onChange }) {
  return (
    <div className="flex items-center gap-3 bg-white/60 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4">
      <span className="text-blue-500">{icon}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full py-3 bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder:text-gray-400"
      />
    </div>
  )
}

function SocialBtn({ icon, label }) {
  return (
    <button className="flex items-center justify-center gap-2 py-3 border border-gray-200 dark:border-gray-700 rounded-xl text-[10px] font-bold text-slate-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
      {icon} {label}
    </button>
  )
}
