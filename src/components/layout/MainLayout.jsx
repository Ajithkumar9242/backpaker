import { Outlet, Link, useLocation } from "react-router-dom"
import { useState } from "react"
import {
  Home,
  Search,
  Heart,
  User,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Bell,
  LogOut,
  Map,
  Compass,
  MessageCircle
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useSelector } from "react-redux"

// import FloatingActionButton from "./FloatingActionButton"

export default function MainLayout() {
    const { user } = useSelector((state) => state.auth);
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const hideBottomNav = location.pathname.startsWith("/trip/")

  // Get unread notifications count for badge
  const notifications = useSelector(state => state.notifications?.items || [])
  const unreadCount = notifications.filter(n => !n.read).length

  return (
   <div className="
  min-h-screen flex 
  bg-gray-50 dark:bg-slate-900 
  text-slate-900 dark:text-slate-100
  selection:bg-blue-100 dark:selection:bg-blue-500/30
">

      {/* 🖥 Sidebar — Desktop Only */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 80 : 280 }}
        transition={{ duration: 0.2 }}

        className="hidden md:flex flex-col 
  bg-white dark:bg-slate-900 
  border-r border-gray-100 dark:border-slate-800 h-screen sticky top-0 z-40 shadow-sm"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 h-20">
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                  <Compass size={20} strokeWidth={2.5} />
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">
Backpackr
</span>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-xl text-slate-400 hover:bg-gray-50 hover:text-slate-600 transition-colors"
          >
            {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex-1 px-4 space-y-2 overflow-y-auto py-4">
          <NavLink to="/home" icon={<Home size={22} />} label="Home" collapsed={collapsed} active={location.pathname === "/home"} />
          <NavLink to="/discover" icon={<Search size={22} />} label="Discover" collapsed={collapsed} active={location.pathname === "/discover"} />
          <NavLink to="/saved" icon={<Heart size={22} />} label="Saved" collapsed={collapsed} active={location.pathname === "/saved"} />
          <NavLink to="/my-trips" icon={<Map size={22} />} label="My Trips" collapsed={collapsed} active={location.pathname === "/my-trips"} />
          
          <div className="my-4 border-t border-gray-100 mx-2" />
          
          <NavLink 
             to="/notifications" 
             icon={<Bell size={22} />} 
             label="Notifications" 
             collapsed={collapsed} 
             active={location.pathname === "/notifications"}
             badgeCount={unreadCount}
          />
          <NavLink to="/profile" icon={<User size={22} />} label="Profile" collapsed={collapsed} active={location.pathname === "/profile"} />
          <NavLink to="/chat" icon={<MessageCircle size={22} />} label="Messages" collapsed={collapsed} active={location.pathname === "/chat"} />
        </div>

        {/* Footer User Info (Optional) */}
        <div className="p-4 border-t border-gray-50">
           <Link to="/profile" className={`flex items-center gap-3 p-2 rounded-xl 
  hover:bg-gray-50 dark:hover:bg-slate-800 
  transition-colorss ${collapsed ? 'justify-center' : ''}`}>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                   {user?.name?.charAt(0) || <User size={18} />}
              </div>
              {!collapsed && (
                  <div className="flex-1 overflow-hidden">
                      <p className="text-sm font-bold text-slate-700 truncate">  {user?.name || <User size={18} />}</p>
                      <p className="text-xs text-slate-400 truncate">  {user?.email || <User size={18} />}</p>
                  </div>
              )}
           </Link>
        </div>
      </motion.aside>

      {/* 📱 Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth pb-28 md:pb-6 custom-scrollbar">
            <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
transition={{ duration: 0.2 }}

                className="w-full max-w-[1600px] mx-auto"
            >
                <Outlet />
            </motion.div>
            </AnimatePresence>
        </div>
      </main>

      {/* 📱 Bottom Nav — Mobile Only */}
      {/* Floating Action Button (Centered) */}
      {/* <FloatingActionButton /> */}

{/* 📱 Bottom Nav — Mobile Only */}
{!hideBottomNav && (
  <nav className="fixed bottom-4 left-0 right-0 md:hidden z-40 flex justify-center pointer-events-none">
    <div className="
      pointer-events-auto
      w-[92%] max-w-md
      bg-white/70 dark:bg-slate-900/70
      backdrop-blur-2xl
      border border-white/20 dark:border-slate-800
      shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)]
      rounded-3xl
      px-6 py-3
    ">
      <div className="flex items-center justify-between">

        <BottomNavItem
          to="/home"
          icon={<Home size={22} />}
          label="Home"
          active={location.pathname === "/home"}
        />

        <BottomNavItem
          to="/discover"
          icon={<Search size={22} />}
          label="Explore"
          active={location.pathname === "/discover"}
        />

        <BottomNavItem
          to="/chat"
          icon={<MessageCircle size={22} />}
          label="Chat"
          active={location.pathname === "/chat"}
        />

        <BottomNavItem
          to="/notifications"
          icon={<Bell size={22} />}
          label="Alerts"
          active={location.pathname === "/notifications"}
          badgeCount={unreadCount}
        />

        <BottomNavItem
          to="/profile"
          icon={<User size={22} />}
          label="Profile"
          active={location.pathname === "/profile"}
        />

      </div>
    </div>
  </nav>
)}


    </div>
  )
}

/* 🖥 Desktop Nav Link Component */
function NavLink({ to, icon, label, collapsed, active, badgeCount }) {
  return (
    <Link to={to} className="relative group">
       {/* Active Indicator Bar */}
       {active && (
           <motion.div 
             layoutId="activeNavIndicator"
             className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-r-full" 
           />
       )}
       
       <div className={`
          flex items-center gap-4 px-3 py-3 rounded-xl mx-2 transition-all duration-200
          ${active 
  ? "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 font-semibold"
  : "text-slate-500 dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
}
       `}>
          <div className={`relative ${collapsed ? 'mx-auto' : ''}`}>
             {icon}
             {badgeCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white ring-2 ring-white">
                    {badgeCount > 9 ? '9+' : badgeCount}
                </span>
             )}
          </div>

          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="whitespace-nowrap overflow-hidden"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
       </div>
       
       {/* Tooltip for collapsed state */}
       {collapsed && (
          <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-2 py-1 bg-slate-800 dark:bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
             {label}
          </div>
       )}
    </Link>
  )
}

/* 📱 Mobile Bottom Nav Item Component */
function BottomNavItem({ to, icon, label, active, badgeCount }) {
  return (
    <Link to={to} className="flex flex-col items-center justify-center relative">

      <motion.div
        whileTap={{ scale: 0.85 }}
        animate={{
          y: active ? -4 : 0,
          scale: active ? 1.15 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative"
      >
        {/* Active Glow */}
        {active && (
          <motion.div
            layoutId="mobileActiveGlow"
            className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"
          />
        )}

        {/* Icon Container */}
        <div className={`
          relative z-10 p-2 rounded-2xl transition
          ${active
            ? "text-blue-600 dark:text-blue-400"
            : "text-slate-400 dark:text-slate-500"}
        `}>
          {icon}
        </div>

        {/* Badge */}
        {badgeCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="
              absolute -top-1 -right-1
              min-w-[18px] h-[18px]
              px-1.5
              flex items-center justify-center
              bg-red-500 text-white
              text-[10px] font-bold
              rounded-full
              shadow-lg
            "
          >
            {badgeCount > 9 ? "9+" : badgeCount}
          </motion.span>
        )}
      </motion.div>

      {/* Label */}
      <motion.span
        animate={{
          opacity: active ? 1 : 0.5,
          y: active ? 0 : 4,
        }}
        transition={{ duration: 0.2 }}
        className={`
          text-[10px] mt-1 font-medium
          ${active
            ? "text-blue-600 dark:text-blue-400"
            : "text-slate-400"}
        `}
      >
        {label}
      </motion.span>
    </Link>
  )
}
