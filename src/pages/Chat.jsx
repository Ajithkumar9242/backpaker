import { useSelector, useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import { setActiveChat } from "../features/chat/chatSlice"
import { motion } from "framer-motion"
import { MessageCircle, ChevronRight } from "lucide-react"

export default function Chat() {
  const { chats } = useSelector(state => state.chat)
  const dispatch = useDispatch()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-slate-900 dark:text-white pb-20 pt-6 px-4 sm:px-6 max-w-2xl mx-auto">
      
      {/* 💬 Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-2xl">
           <MessageCircle size={24} />
        </div>
        <div>
           <h2 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
             Messages
           </h2>
           <p className="text-xs font-medium text-slate-400 dark:text-gray-400">
             {chats.length} active conversation{chats.length !== 1 && 's'}
           </p>
        </div>
      </div>

      {/* 📝 Chat List */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {chats.map((chat) => (
          <motion.div variants={itemVariants} key={chat.id}>
            <Link
              to={`/chat/${chat.id}`}
              onClick={() => dispatch(setActiveChat(chat.id))}
              className="group relative flex items-center justify-between p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-100 dark:hover:border-gray-600 transition-all duration-200 active:scale-[0.99]"
            >
              <div className="flex items-center gap-4 overflow-hidden">
                
                {/* 👤 Avatar */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-700 dark:to-gray-800 text-blue-600 dark:text-blue-300 flex items-center justify-center border border-blue-100 dark:border-gray-600 shadow-inner">
                   <span className="font-bold text-sm">
                      {chat.user.charAt(0).toUpperCase()}
                   </span>
                </div>

                {/* 📄 Content */}
                <div className="flex flex-col min-w-0">
                  <p className="font-bold text-slate-800 dark:text-white text-sm group-hover:text-blue-600 transition-colors">
                    {chat.user}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-gray-400 truncate font-medium opacity-80">
                    {chat.lastMessage}
                  </p>
                </div>
              </div>

              {/* ➡️ Icon */}
              <div className="pl-2">
                <div className="w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-700 flex items-center justify-center text-gray-300 dark:text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                   <ChevronRight size={16} />
                </div>
              </div>

            </Link>
          </motion.div>
        ))}

        {/* 💤 Empty State */}
        {chats.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
                <MessageCircle size={48} className="mb-2 text-gray-300 dark:text-gray-600" />
                <p className="text-sm font-medium text-gray-400 dark:text-gray-500">
                  No messages yet
                </p>
            </div>
        )}
      </motion.div>
    </div>
  )
}
