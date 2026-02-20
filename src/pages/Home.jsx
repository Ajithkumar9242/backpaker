import { Link } from "react-router-dom";
import { Bell, MapPin, Star, Globe, Heart, Camera, Trophy, Search, User } from "lucide-react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

export default function Home() {
  const { trips } = useSelector((state) => state.trips);
  const { user } = useSelector((state) => state.auth);

  const featured = trips[0];
  const notifications = useSelector((state) => state.notifications.items);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-slate-900 dark:text-white transition-colors">
      
      <motion.div
        className="pb-24 sm:pb-8 px-4 sm:px-6 pt-6 max-w-md mx-auto sm:max-w-2xl md:max-w-4xl lg:max-w-5xl"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >

        {/* 🔝 Top Bar */}
        <motion.div variants={itemVariants} className="flex items-center justify-between mb-8">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight flex items-center gap-2">
              <Globe className="w-6 h-6 text-blue-600" />
              Backpackr
            </h1>
            <p className="text-xs font-medium text-slate-400 dark:text-gray-400 ml-8">
              Explore the world 🌍
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* 🔔 Notifications */}
            <Link
              to="/notifications"
              className="relative p-2.5 rounded-full bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 text-slate-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 transition-colors"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-2 bg-red-500 border-2 border-white dark:border-gray-800 w-2.5 h-2.5 rounded-full"></span>
              )}
            </Link>

            {/* 👤 Avatar */}
            <Link to="/profile" className="relative group">
              <div className="p-0.5 rounded-full border-2 border-blue-100 dark:border-gray-700 group-hover:border-blue-300 transition-colors">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center text-sm font-bold shadow-md">
                    {user?.name?.charAt(0) || <User size={18} />}
                  </div>
                )}
              </div>
            </Link>
          </div>
        </motion.div>

        {/* 🌈 Welcome */}
        <motion.div 
          variants={itemVariants} 
          className="relative overflow-hidden rounded-3xl p-6 mb-8 text-white bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 shadow-xl shadow-blue-500/20"
        >
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white/10 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-white/10 blur-2xl"></div>

          <div className="relative z-10">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-1">
                Welcome back, {user?.name?.split(' ')[0] || "Traveler"} 👋
              </h2>
              <p className="text-blue-100 text-sm font-medium opacity-90">
                Ready to plan your next great escape?
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Trips", value: "12" },
                { label: "Saved", value: "4" },
                { label: "Countries", value: "3" }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-center hover:scale-105 transition">
                  <p className="font-bold text-lg">{stat.value}</p>
                  <p className="text-[10px] uppercase tracking-wider opacity-80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 🚀 Quick Access */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Explore</h3>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[
              { to: "/discover", icon: <Search size={20} />, label: "Discover", color: "bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300" },
              { to: "/saved", icon: <Heart size={20} />, label: "Saved", color: "bg-rose-100 dark:bg-rose-900 text-rose-600 dark:text-rose-300" },
              { to: "/feed", icon: <Camera size={20} />, label: "Feed", color: "bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-300" },
              { to: "/achievements", icon: <Trophy size={20} />, label: "Awards", color: "bg-violet-100 dark:bg-violet-900 text-violet-600 dark:text-violet-300" },
            ].map((item, idx) => (
              <Link key={idx} to={item.to} className="flex flex-col items-center gap-2 group">
                <div className={`p-4 rounded-2xl ${item.color} shadow-sm group-hover:scale-105 group-hover:shadow-md transition-all`}>
                  {item.icon}
                </div>
                <span className="text-xs font-medium text-slate-600 dark:text-gray-400 group-hover:text-slate-900 dark:group-hover:text-white">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* 🌴 Featured */}
        {featured && (
          <motion.div variants={itemVariants} className="mb-6">
            <div className="flex items-center justify-between mb-4 px-1">
              <h3 className="text-base font-bold text-slate-800 dark:text-white">Featured Trip</h3>
              <Link to="/discover" className="text-xs font-semibold text-blue-600 hover:text-blue-700">View All</Link>
            </div>

            <Link to={`/trip/${featured.id}`} className="group block rounded-3xl overflow-hidden bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition">
              
              <div className="relative h-56 w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src={featured.image}
                  alt={featured.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-4 right-4 z-20 bg-white dark:bg-gray-700 px-2.5 py-1 rounded-full text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1 shadow-sm">
                  <Star size={12} className="text-orange-400 fill-orange-400" />
                  {featured.rating}
                </div>
              </div>

              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-blue-600 transition">
                      {featured.title}
                    </h3>
                    <div className="flex items-center text-slate-500 dark:text-gray-400 text-xs mt-1">
                      <MapPin size={14} className="mr-1" />
                      {featured.location}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-slate-400 dark:text-gray-500">Starting at</span>
                    <span className="text-lg font-bold text-blue-600">₹{featured.price}</span>
                  </div>
                </div>
              </div>

            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
