import { useState, useMemo } from "react"
import { useSelector } from "react-redux"
import { motion, AnimatePresence } from "framer-motion"
import { Search, MapPin, X, Compass } from "lucide-react"

export default function SearchBar({ query, setQuery }) {
  const { trips } = useSelector(state => state.trips)
  const [focused, setFocused] = useState(false)

  // ⚡ PERFORMANCE FIX (no filtering on every render)
  const suggestions = useMemo(() => {
    if (!query) return []
    return trips
      .filter(trip =>
        trip.title.toLowerCase().includes(query.toLowerCase())
      )
      .slice(0, 5)
  }, [query, trips])

  return (
    <div className="relative w-full max-w-2xl mx-auto z-50">
      
      {/* 🔍 Search Input */}
      <div className="relative flex items-center">
        
        <div className={`absolute left-4 transition-colors ${focused ? 'text-blue-600' : 'text-slate-400 dark:text-slate-500'}`}>
          <Search size={20} strokeWidth={2.5} />
        </div>

        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Where to next?"
          className={`
            w-full pl-12 pr-12 py-4 rounded-2xl text-sm font-medium
            bg-white text-slate-800 placeholder:text-slate-400
            border border-slate-100 shadow-sm transition-all duration-200
            dark:bg-slate-900 dark:text-white dark:border-slate-700 dark:placeholder:text-slate-500
            ${focused 
              ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-md' 
              : 'hover:border-slate-200 dark:hover:border-slate-600'
            }
          `}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
        />

        {/* ❌ Clear */}
        <AnimatePresence>
          {query && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setQuery("")}
              className="absolute right-4 p-1.5 rounded-full bg-slate-100 text-slate-400 hover:bg-blue-50 hover:text-blue-600 dark:bg-slate-800 dark:text-slate-500 dark:hover:bg-slate-700 transition-colors"
            >
              <X size={14} strokeWidth={3} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* 📍 Dropdown */}
      <AnimatePresence>
        {focused && query && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-3 w-full rounded-3xl overflow-hidden border shadow-xl
            bg-white border-slate-100
            dark:bg-slate-900 dark:border-slate-700"
          >
            <div className="p-2">

              {/* Header */}
              <div className="px-4 py-3 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Compass size={12} className="text-blue-500" />
                  Popular Match
                </span>
                <span className="text-[10px] font-bold text-slate-300 dark:text-slate-600 uppercase">
                  Destinations
                </span>
              </div>

              {/* Results */}
              <div className="space-y-1">
                {suggestions.length > 0 ? (
                  suggestions.map(trip => (
                    <div
                      key={trip.id}
                      onClick={() => setQuery(trip.title)}
                      className="group flex items-center gap-4 px-3 py-3 rounded-2xl cursor-pointer
                      hover:bg-blue-50 dark:hover:bg-slate-800 transition-all"
                    >
                      
                      {/* Image */}
                      <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0">
                        {trip.image ? (
                          <img 
                            src={trip.image} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                            alt={trip.title} 
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-blue-200">
                            <MapPin size={20} />
                          </div>
                        )}
                      </div>
                      
                      {/* Text */}
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200 truncate">
                          {trip.title}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                          <MapPin size={10} className="text-blue-400" />
                          {trip.location || 'Explore the world'}
                        </span>
                      </div>

                      {/* Action */}
                      <div className="ml-auto pr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="text-[10px] font-bold text-blue-600 bg-blue-100 dark:bg-slate-700 dark:text-blue-400 px-2 py-1 rounded-lg">
                          View
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-8 text-center">
                    <p className="text-sm font-bold text-slate-300 dark:text-slate-600">
                      No results for "{query}"
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-50/50 dark:bg-slate-800 p-3 text-center border-t border-slate-100 dark:border-slate-700">
              <p className="text-[10px] font-semibold text-slate-400">
                Press Enter to see all results
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
