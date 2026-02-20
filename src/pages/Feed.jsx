import { motion } from "framer-motion"
import { Heart, MessageCircle, MapPin, Share2, MoreHorizontal, Bookmark, Camera } from "lucide-react"

const posts = [
  {
    id: 1,
    user: "Sophia",
    location: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    caption: "Sunsets, waves & pure bliss 🌊✨",
    likes: 124
  },
  {
    id: 2,
    user: "Daniel",
    location: "Swiss Alps",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    caption: "Breathing clouds ⛰️❄️",
    likes: 89
  },
  {
    id: 3,
    user: "Maya",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    caption: "Lost in romance 🇫🇷❤️",
    likes: 203
  }
]

export default function Feed() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white pb-24 pt-6 px-4">
      <div className="max-w-md mx-auto space-y-6">

        {/* 📸 Header */}
        <div className="flex items-center justify-between sticky top-0 bg-gray-50/95 dark:bg-gray-950/90 backdrop-blur-sm z-10 py-2 mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight flex items-center gap-2">
              Travel Feed <Camera className="text-blue-600" size={24} />
            </h2>
            <p className="text-xs font-medium text-slate-400 dark:text-gray-400">
              See what travelers are sharing
            </p>
          </div>
        </div>

        {/* 📱 Posts */}
        <motion.div 
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {posts.map((post) => (
            <motion.div
              key={post.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4 } }
              }}
              className="bg-white dark:bg-gray-900 rounded-[2rem] shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden"
            >
              {/* 👤 User */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-100 to-indigo-100 dark:from-gray-700 dark:to-gray-800 border border-white dark:border-gray-700 shadow-sm flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold text-sm">
                    {post.user.charAt(0)}
                  </div>
                  
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">
                      {post.user}
                    </p>
                    <div className="flex items-center text-xs text-slate-500 dark:text-gray-400 font-medium">
                      <MapPin size={10} className="mr-1 text-blue-500" />
                      {post.location}
                    </div>
                  </div>
                </div>

                <button className="text-gray-400 dark:text-gray-500 hover:text-slate-800 dark:hover:text-white">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              {/* 🖼️ Image */}
              <div className="relative group">
                 <div className="aspect-[4/5] overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <motion.img
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.4 }}
                      src={post.image}
                      alt={post.caption}
                      className="w-full h-full object-cover"
                    />
                 </div>
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>

              {/* ❤️ Actions */}
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    
                    <motion.button 
                      whileTap={{ scale: 0.8 }}
                      className="group"
                    >
                      <Heart size={26} className="text-slate-800 dark:text-white group-hover:fill-red-500 group-hover:text-red-500" />
                    </motion.button>

                    <button className="group">
                      <MessageCircle size={26} className="text-slate-800 dark:text-white group-hover:text-blue-600" />
                    </button>

                    <button className="group">
                      <Share2 size={24} className="text-slate-800 dark:text-white group-hover:text-blue-600" />
                    </button>
                  </div>

                  <button className="text-slate-800 dark:text-white hover:text-blue-600">
                    <Bookmark size={24} />
                  </button>
                </div>

                {/* 📝 Caption */}
                <div className="space-y-1.5">
                  <p className="text-sm font-bold text-slate-800 dark:text-white">
                    {post.likes} likes
                  </p>

                  <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                    <span className="font-bold text-slate-900 dark:text-white mr-2">
                      {post.user}
                    </span>
                    {post.caption}
                  </p>
                  
                  <p className="text-xs text-gray-400 dark:text-gray-500 uppercase pt-1">
                    2 hours ago
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
