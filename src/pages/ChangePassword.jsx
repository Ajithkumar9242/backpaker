import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { changePassword } from "../features/auth/authSlice"
import { motion, AnimatePresence } from "framer-motion"
import { Lock, ShieldCheck, AlertCircle, CheckCircle2, KeyRound } from "lucide-react"

export default function ChangePassword() {
  const dispatch = useDispatch()
  const { passwordError } = useSelector(state => state.auth)

  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [success, setSuccess] = useState(false)

  const handleSubmit = () => {
    if (!currentPassword || !newPassword || !confirmPassword) return

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match")
      return
    }

    dispatch(changePassword({ currentPassword, newPassword }))
    setSuccess(true)

    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto space-y-6 py-6 text-gray-900 dark:text-white"
    >

      {/* 🛡️ Header */}
      <div className="flex items-center gap-4">
        <div className="p-3 bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-2xl">
            <ShieldCheck size={28} />
        </div>
        <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Security</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Manage your account password
            </p>
        </div>
      </div>

      {/* 📝 Card */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 space-y-5 relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 dark:bg-blue-900/20 rounded-full blur-2xl -mr-16 -mt-16 opacity-50" />

        <div className="space-y-4 relative z-10">
            <InputField
              label="Current Password"
              type="password"
              value={currentPassword}
              onChange={setCurrentPassword}
              placeholder="Enter current password"
            />

            <div className="h-px bg-gray-100 dark:bg-gray-800 my-2" />

            <InputField
              label="New Password"
              type="password"
              value={newPassword}
              onChange={setNewPassword}
              placeholder="Enter new password"
            />

            <InputField
              label="Confirm New Password"
              type="password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="Re-enter new password"
            />
        </div>

        {/* ⚠️ Error */}
        <AnimatePresence>
          {passwordError && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex gap-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-3 rounded-xl text-xs font-medium"
            >
              <AlertCircle size={16} />
              <p>{passwordError}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ✅ Success */}
        <AnimatePresence>
          {success && !passwordError && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex gap-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-xl text-xs font-medium"
            >
              <CheckCircle2 size={16} />
              <p>Password updated successfully</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 🔘 Button */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-slate-800 to-slate-900 text-white font-semibold shadow-lg shadow-slate-200 dark:shadow-none flex items-center justify-center gap-2"
        >
          <KeyRound size={18} />
          Update Password
        </motion.button>
      </div>

    </motion.div>
  )
}

function InputField({ label, type, value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false);

  return (
    <div>
      <label className={`text-xs font-bold uppercase mb-1.5 block transition ${
        focused ? 'text-blue-600' : 'text-gray-500 dark:text-gray-400'
      }`}>
        {label}
      </label>

      <div className="relative">
        <div className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${
          focused ? 'text-blue-600' : 'text-gray-400 dark:text-gray-500'
        }`}>
          <Lock size={16} />
        </div>

        <input
          type={type}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:bg-white dark:focus:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
        />
      </div>
    </div>
  )
}
