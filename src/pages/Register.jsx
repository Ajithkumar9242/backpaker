import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { useDispatch } from "react-redux"
import { registerSuccess } from "../features/auth/authSlice"

import { Scene } from "./Scene"
import ErrorBoundary from "./ErrorBoundary"
import { User, Mail, Lock } from "lucide-react"

export default function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)

  const handleRegister = () => {
    if (!name || !email || !password) {
      setError("All fields required")
      return
    }

    const newUser = { name, email, password }

    dispatch(registerSuccess(newUser))
    navigate("/home")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">

      <motion.div className="w-full max-w-md bg-white dark:bg-gray-900 p-8 rounded-2xl shadow border border-gray-100 dark:border-gray-800">

        <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">
          Create Account 🚀
        </h2>

        <RegInput icon={<User size={18} />} placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
        <RegInput icon={<Mail size={18} />} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <RegInput icon={<Lock size={18} />} placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />

        {error && <p className="text-red-500 text-xs">{error}</p>}

        <button onClick={handleRegister} className="btn-primary w-full mt-4">
          Create Account
        </button>

        <p className="text-xs mt-4 text-gray-600 dark:text-gray-400">
          Already a member? <Link to="/login" className="text-blue-600">Login</Link>
        </p>

      </motion.div>
    </div>
  )
}

function RegInput({ icon, placeholder, type = "text", value, onChange }) {
  return (
    <div className="flex items-center gap-3 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-xl px-4 mb-3">
      <span className="text-blue-500">{icon}</span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full py-3 outline-none text-sm text-slate-900 dark:text-white placeholder:text-gray-400"
      />
    </div>
  )
}
