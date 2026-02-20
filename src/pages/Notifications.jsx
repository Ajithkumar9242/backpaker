import { motion } from "framer-motion"
import { Bell, Tag, Map, CheckCircle, Clock, ChevronRight, Sparkles } from "lucide-react"

const notifications = [
  { id: 1, title: "Price Drop ✨", desc: "Bali Beach Retreat is now cheaper" },
  { id: 2, title: "New Destination 🌍", desc: "Explore Iceland Northern Lights" },
  { id: 3, title: "Booking Confirmed 🎉", desc: "Your Maldives trip is ready" }
]

export default function Notifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { x: 0, opacity: 1 }
  }

  const getNotificationStyle = (title) => {
    if (title.includes("Price")) return { icon: <Tag size={20} />, color: "bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-300" }
    if (title.includes("Booking")) return { icon: <CheckCircle size={20} />, color: "bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300" }
    if (title.includes("Destination")) return { icon: <Map size={20} />, color: "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300" }
    return { icon: <Sparkles size={20} />, color: "bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300" }
  }

  return (
    <motion.div 
      className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white pb-24 pt-6 px-4 max-w-xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 🔔 Header */}
      <div className="flex items-center justify-between mb-8 px-2">
        <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-sm text-slate-700 dark:text-gray-300">
                <Bell size={20} />
            </div>
            <div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">Notifications</h2>
                <p className="text-xs text-slate-400 dark:text-gray-400">
                  You have {notifications.length} unread updates
                </p>
            </div>
        </div>

        <button className="text-xs font-bold text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 px-3 py-1.5 rounded-full transition">
            Mark all read
        </button>
      </div>

      {/* 📋 List */}
      <div className="space-y-4">
        {notifications.length > 0 ? (
          notifications.map((n) => {
            const style = getNotificationStyle(n.title)

            return (
              <motion.div
                key={n.id}
                variants={itemVariants}
                whileTap={{ scale: 0.98 }}
                className="group bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex items-start gap-4 relative hover:shadow-md transition"
              >
                {/* Icon */}
                <div className={`p-3 rounded-2xl ${style.color}`}>
                  {style.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white truncate pr-2">
                      {n.title}
                    </h3>
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 flex items-center gap-1">
                      2h <Clock size={10} />
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-1 leading-relaxed">
                    {n.desc}
                  </p>
                </div>

                {/* 🔵 Unread Dot */}
                <div className="absolute top-5 right-3 w-2 h-2 rounded-full bg-blue-500 ring-4 ring-blue-100 dark:ring-blue-900" />
              </motion.div>
            )
          })
        ) : (
          <div className="text-center py-20 opacity-50">
            <Bell size={48} className="mx-auto mb-4 text-gray-300 dark:text-gray-600" />
            <p className="text-sm text-gray-400 dark:text-gray-500">
              No new notifications
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <button className="text-xs font-semibold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 flex items-center justify-center gap-1 w-full">
            View earlier notifications <ChevronRight size={12} />
        </button>
      </div>
    </motion.div>
  )
}
