import { useDispatch, useSelector } from "react-redux"
import { toggleTheme } from "../features/theme/themeSlice"
import { logout } from "../features/auth/authSlice"
import { togglePreference } from "../features/preferences/preferencesSlice"
import { User, Moon, Bell, Shield, LogOut, ChevronRight, Mail, Smartphone, Lock, Globe } from "lucide-react"
import { Link } from "react-router-dom"
import { memo } from "react"

export default function Settings() {
  const dispatch = useDispatch()
  const { darkMode } = useSelector(state => state.theme)
  const { user } = useSelector(state => state.auth)
  const prefs = useSelector(state => state.preferences)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pb-24 pt-6 px-4 max-w-2xl mx-auto">

      {/* ⚙️ Header */}
      <div className="mb-8 pl-1">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Settings</h2>
        <p className="text-sm text-slate-400">Manage your preferences</p>
      </div>

      <div className="space-y-6">

        {/* 👤 Account */}
        <Section title="Account">
          <Card>
            <Row icon={<User size={18} />} label="Name" value={user?.name} border />
            <Row icon={<Mail size={18} />} label="Email" value={user?.email} />
          </Card>
        </Section>

        {/* 🎨 Appearance */}
        <Section title="Appearance">
          <Card>
            <ToggleRow
              icon={<Moon size={18} />}
              label="Dark Mode"
              enabled={darkMode}
              onClick={() => dispatch(toggleTheme())}
            />
          </Card>
        </Section>

        {/* 🔔 Notifications */}
        <Section title="Notifications">
          <Card>
            <ToggleRow
              icon={<Smartphone size={18} />}
              label="Push Notifications"
              enabled={prefs.push}
              onClick={() => dispatch(togglePreference("push"))}
              border
            />
            <ToggleRow
              icon={<Globe size={18} />}
              label="Trip Updates"
              enabled={prefs.updates}
              onClick={() => dispatch(togglePreference("updates"))}
              border
            />
            <ToggleRow
              icon={<Bell size={18} />}
              label="Promotions"
              enabled={prefs.promotions}
              onClick={() => dispatch(togglePreference("promotions"))}
            />
          </Card>
        </Section>

        {/* 🔒 Privacy */}
        <Section title="Privacy & Security">
          <Card>
            <Row icon={<Lock size={18} />} label="Password" value="••••••••" border />
            <Row
              icon={<Shield size={18} />}
              label="Two-Factor Auth"
              value={<span className="text-orange-500">Disabled</span>}
              border
            />

            <div className="p-4 flex justify-between items-center hover:bg-gray-50 dark:hover:bg-slate-800 transition">
              <div className="flex items-center gap-3">
                <Lock size={18} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  Change Password
                </span>
              </div>
              <Link to="/change-password" className="text-blue-600 flex items-center gap-1 text-sm font-semibold">
                Update <ChevronRight size={16} />
              </Link>
            </div>
          </Card>
        </Section>

        {/* 🚪 Logout */}
        <button
          onClick={() => dispatch(logout())}
          className="w-full mt-4 p-4 rounded-2xl bg-red-50 dark:bg-red-500/10 text-red-600 font-bold flex items-center justify-center gap-2 hover:bg-red-100 dark:hover:bg-red-500/20 transition"
        >
          <LogOut size={18} />
          Log Out
        </button>

      </div>
    </div>
  )
}

const Section = ({ title, children }) => (
  <div>
    <h3 className="text-xs font-bold text-slate-400 uppercase mb-3 ml-1">{title}</h3>
    {children}
  </div>
)

const Card = ({ children }) => (
  <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden">
    {children}
  </div>
)

const Row = memo(({ label, value, icon, border }) => (
  <div className={`p-4 flex justify-between items-center ${border ? 'border-b border-gray-50 dark:border-slate-800' : ''}`}>
    <div className="flex items-center gap-3">
      <div className="text-slate-400">{icon}</div>
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
    </div>
    <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{value}</span>
  </div>
))

const ToggleRow = memo(({ label, enabled, onClick, icon, border }) => (
  <div
    onClick={onClick}
    className={`p-4 flex justify-between items-center cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800 transition ${
      border ? 'border-b border-gray-50 dark:border-slate-800' : ''
    }`}
  >
    <div className="flex items-center gap-3">
      <div className="text-slate-400">{icon}</div>
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
    </div>

    {/* ⚡ PURE CSS toggle (NO FRAMER = NO LAG) */}
    <div className={`w-11 h-6 flex items-center rounded-full p-1 transition-all ${
      enabled ? "bg-blue-600" : "bg-gray-300 dark:bg-slate-700"
    }`}>
      <div className={`w-4 h-4 bg-white rounded-full shadow transform transition ${
        enabled ? "translate-x-5" : ""
      }`} />
    </div>
  </div>
))
