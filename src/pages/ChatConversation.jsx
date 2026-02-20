import { useParams, Link } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { useState, useEffect, useRef } from "react"
import { sendMessage } from "../features/chat/chatSlice"
import { motion, AnimatePresence } from "framer-motion"
import { Send, ChevronLeft, MoreVertical, Phone, Image as ImageIcon, Smile } from "lucide-react"

export default function ChatConversation() {
  const { id } = useParams()
  const dispatch = useDispatch()

  const [text, setText] = useState("")
  const [typing, setTyping] = useState(false)

  const messagesEndRef = useRef(null)

  const chat = useSelector(state =>
    state.chat.chats.find(c => c.id === id)
  )

  if (!chat) return (
    <div className="flex items-center justify-center h-[70vh] text-gray-400 dark:text-gray-500">
      <p>Conversation not found</p>
    </div>
  )

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [chat.messages, chat.messages.length, typing])

  const handleSend = () => {
    if (!text.trim()) return

    dispatch(sendMessage({
      chatId: id,
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    }))

    setText("")
    setTyping(true)

    setTimeout(() => setTyping(false), 1200)
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-[85vh] sm:h-[600px] bg-gray-50 dark:bg-gray-950 sm:rounded-3xl sm:shadow-2xl sm:shadow-blue-900/10 overflow-hidden relative border border-gray-100 dark:border-gray-800">

      {/* 👤 Header */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between sticky top-0 z-10">
        
        <div className="flex items-center gap-3">
          <Link to="/chat" className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition">
            <ChevronLeft size={22} />
          </Link>
          
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
                {chat.user.charAt(0)}
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
          </div>

          <div>
            <h2 className="text-sm font-bold text-slate-800 dark:text-white leading-tight">
              {chat.user}
            </h2>
            <p className="text-xs text-green-600 font-medium">Online</p>
          </div>
        </div>

        <div className="flex items-center gap-1 text-gray-400 dark:text-gray-500">
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 transition">
                <Phone size={20} />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-slate-800 dark:hover:text-white transition">
                <MoreVertical size={20} />
            </button>
        </div>
      </div>

      {/* 💬 Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950 custom-scrollbar">

        <div className="flex justify-center my-4">
            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 bg-gray-200/50 dark:bg-gray-800 px-3 py-1 rounded-full uppercase tracking-wider">
              Today
            </span>
        </div>

        <AnimatePresence initial={false}>
          {chat.messages.map((msg, i) => {
            const isMe = msg.fromMe
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.2 }}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] px-4 py-3 shadow-sm ${
                    isMe
                      ? "bg-blue-600 text-white rounded-2xl rounded-tr-sm"
                      : "bg-white dark:bg-gray-800 text-slate-800 dark:text-white border border-gray-100 dark:border-gray-700 rounded-2xl rounded-tl-sm"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>

                  <div className={`text-[10px] mt-1 flex items-center justify-end gap-1 ${
                    isMe ? "text-blue-100" : "text-gray-400 dark:text-gray-500"
                  }`}>
                    {msg.time || "10:32 AM"}
                    {isMe && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 6 9 17l-5-5"/>
                        <path d="m20 10-7.303 9"/>
                      </svg>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {/* ⌛ Typing */}
        <AnimatePresence>
          {typing && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-4 py-3 rounded-2xl shadow-sm flex gap-1.5">
                {[0,1,2].map(i => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.2 }}
                    className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} className="h-1" />
      </div>

      {/* ✍️ Input */}
      <div className="bg-white dark:bg-gray-900 p-3 sm:p-4 border-t border-gray-100 dark:border-gray-800">
        <div className="flex items-end gap-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-[24px] p-2 pl-4 focus-within:ring-2 focus-within:ring-blue-500/20 transition">
            
            <button className="pb-2.5 text-gray-400 dark:text-gray-500 hover:text-blue-600">
                <ImageIcon size={20} />
            </button>

            <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                rows={1}
                className="flex-1 bg-transparent border-none text-sm text-slate-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-0 py-2.5 resize-none"
                style={{ minHeight: "44px" }}
            />

            <div className="flex items-center gap-1 pb-1">
                <button className="p-2 text-gray-400 dark:text-gray-500 hover:text-amber-500">
                    <Smile size={20} />
                </button>

                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={handleSend}
                    disabled={!text.trim()}
                    className="p-2.5 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 disabled:opacity-50"
                >
                    <Send size={18} />
                </motion.button>
            </div>
        </div>
      </div>
    </div>
  )
}
