import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { useSelector, useDispatch } from "react-redux"
import { logout, updateProfile } from "../features/auth/authSlice"
import { useState } from "react"

import Badges from "../components/gamification/Badges"
import StatsCards from "../components/gamification/StatsCards"
import { Settings, Heart, Map, Crown, Trophy, Pencil, ChevronRight, LogOut, Camera, X } from "lucide-react"

export default function Profile() {
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)

  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user?.name || "")
  const [avatar, setAvatar] = useState(user?.avatar || null)

  const handleSave = () => {
    dispatch(updateProfile({ name, avatar }))
    setEditing(false)
  }

  const handleImageUpload = e => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      setAvatar(reader.result)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-24 sm:pb-12 pt-6 px-4 max-w-3xl mx-auto">
      
      {/* 🌈 Profile Header Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl p-6 mb-6 text-white bg-gradient-to-br from-blue-600 to-indigo-700 shadow-xl shadow-blue-500/20"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center sm:flex-row sm:items-start sm:justify-between gap-6">
          
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="relative group">
              <div className="p-1 rounded-full border-2 border-white/30">
                {avatar ? (
                  <img
                    src={avatar}
                    alt="Profile"
                    className="w-24 h-24 sm:w-20 sm:h-20 rounded-full object-cover border-4 border-white/10 shadow-lg"
                  />
                ) : (
                  <div className="w-24 h-24 sm:w-20 sm:h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl font-bold shadow-inner">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                )}
              </div>
              <button 
                onClick={() => setEditing(true)}
                className="absolute bottom-1 right-1 p-2 bg-white text-blue-600 rounded-full shadow-lg hover:scale-110 transition-transform sm:hidden"
              >
                <Pencil size={14} />
              </button>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight">
                {user?.name || "Traveler"}
              </h2>
              <p className="text-sm text-blue-100 font-medium opacity-80">
                {user?.email}
              </p>
              
              <div className="mt-4 min-w-[200px]">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-1.5 opacity-90">
                  <span>Level 12</span>
                  <span>350 XP left</span>
                </div>
                <div className="w-full bg-black/20 rounded-full h-2 overflow-hidden backdrop-blur-sm">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "65%" }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="bg-white h-full rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" 
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setEditing(true)}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-colors text-sm font-medium border border-white/10"
          >
            <Pencil size={16} />
            Edit Profile
          </button>
        </div>
      </motion.div>

      {/* 📊 Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 ml-1">Overview</h3>
        <StatsCards />
      </motion.div>

      {/* 🏅 Badges */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 mb-6"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-base font-bold text-gray-800 dark:text-white">Recent Badges</h3>
          <Link to="/achievements" className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
            View All <ChevronRight size={12} />
          </Link>
        </div>
        <Badges />
      </motion.div>

      {/* 🚀 Navigation Menu */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-6"
      >
        <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Account</h3>
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <NavCard to="/saved" icon={<Heart size={18} />} label="Saved Trips" color="text-rose-500 bg-rose-50 dark:bg-rose-900/30" />
                <div className="h-px bg-gray-50 dark:bg-gray-800 mx-4" />
                <NavCard to="/my-trips" icon={<Map size={18} />} label="My Trips" color="text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30" />
                <div className="h-px bg-gray-50 dark:bg-gray-800 mx-4" />
                <NavCard to="/achievements" icon={<Trophy size={18} />} label="Achievements" color="text-amber-500 bg-amber-50 dark:bg-amber-900/30" />
            </div>
        </div>

        <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">General</h3>
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <NavCard to="/pro" icon={<Crown size={18} />} label="Pro Membership" color="text-violet-500 bg-violet-50 dark:bg-violet-900/30" />
                <div className="h-px bg-gray-50 dark:bg-gray-800 mx-4" />
                <NavCard to="/settings" icon={<Settings size={18} />} label="Settings" color="text-slate-500 bg-slate-100 dark:bg-gray-800" />
            </div>
        </div>

        <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => dispatch(logout())}
            className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
        >
            <LogOut size={18} />
            Log Out
        </motion.button>
      </motion.div>

      {/* ✨ Edit Modal */}
      <AnimatePresence>
        {editing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />

            <motion.div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-6 overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">Edit Profile</h3>
                <button 
                  onClick={() => setEditing(false)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex flex-col items-center">
                   <div className="relative group cursor-pointer">
                      <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 shadow-inner">
                        {avatar ? (
                            <img src={avatar} className="w-full h-full object-cover" alt="Preview" />
                        ) : (
                            <div className="w-full h-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-500">
                                <UserIcon size={32} />
                            </div>
                        )}
                      </div>
                      <label className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity rounded-full cursor-pointer">
                        <Camera size={24} />
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                      </label>
                   </div>
                   <p className="text-xs text-gray-400 mt-2">Tap to change photo</p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Display Name</label>
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-800 dark:text-white"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                    <button className="flex-1 py-3.5 rounded-xl text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                        Cancel
                    </button>
                    <button onClick={handleSave} className="flex-1 py-3.5 rounded-xl bg-blue-600 text-white">
                        Save Changes
                    </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ✨ Reusable NavCard */
function NavCard({ to, icon, label, color }) {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
    >
      <div className="flex items-center gap-4">
        <div className={`p-2.5 rounded-xl ${color} group-hover:scale-110 transition-transform duration-200`}>
          {icon}
        </div>
        <span className="text-sm font-semibold text-slate-700 dark:text-gray-300">{label}</span>
      </div>
      <ChevronRight size={16} className="text-gray-300 dark:text-gray-600 group-hover:translate-x-1 transition-all" />
    </Link>
  )
}

/* Helper for fallback avatar */
function UserIcon({ size }) {
    return (
        <svg 
            width={size} 
            height={size} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
        >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
        </svg>
    )
}
