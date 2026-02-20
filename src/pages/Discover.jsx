import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { Search, Map as MapIcon, List, Filter, X } from "lucide-react";

import TripCard from "../components/trips/TripCard";
import RealMap from "../components/map/RealMap";
import SkeletonCard from "../components/ui/SkeletonCard";

export default function Discover() {
  const { trips } = useSelector((state) => state.trips);

  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");
  const [maxPrice, setMaxPrice] = useState(null);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [loading] = useState(false);
  const savedTrips = useSelector(state => state.trips.savedTrips)

  // ✅ MEMOIZED FILTER (BIG FIX)
  const filtered = useMemo(() => {
    return trips.filter((trip) => {
      const matchesSearch = trip.title
        .toLowerCase()
        .includes(query.toLowerCase());

      const matchesPrice = maxPrice ? trip.price <= maxPrice : true;

      return matchesSearch && matchesPrice;
    });
  }, [trips, query, maxPrice]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white pb-24">

      {/* 🔍 Header */}
      <div className="sticky top-0 z-30 bg-gray-50/95 dark:bg-gray-950/90 backdrop-blur-md pt-4 pb-2 px-4 shadow-sm">
        <div className="max-w-5xl mx-auto space-y-3">

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Where to next?"
              className="w-full pl-11 pr-10 py-3.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />

            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <div className="flex items-center justify-center min-w-[36px] h-9 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <Filter size={14} />
            </div>

            {[null, 500, 1000].map((value, i) => {
              const label =
                value === null
                  ? "Any Price"
                  : value === 500
                  ? "Under ₹500"
                  : "Under ₹1000";

              const isActive = maxPrice === value;

              return (
                <button
                  key={i}
                  onClick={() => setMaxPrice(value)}
                  className={`px-4 py-2 rounded-full text-xs border ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 🗺 Content */}
      <div className="px-4 pt-4 max-w-5xl mx-auto min-h-[60vh]">

        {view === "map" ? (
          <div className="h-[calc(100vh-220px)] w-full rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800">
            <RealMap
              trips={filtered}
              selectedTrip={selectedTrip}
              setSelectedTrip={setSelectedTrip}
            />
          </div>
        ) : (
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-20">
  {loading
    ? [...Array(6)].map((_, i) => <SkeletonCard key={i} />)
    : filtered.map((trip) => (
        <TripCard
          key={trip.id}
          trip={trip}
        />
      ))}

  {!loading && filtered.length === 0 && (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center opacity-60">
      <MapIcon size={48} className="mb-4 text-gray-300 dark:text-gray-600" />
      <p>No destinations found</p>
    </div>
  )}
</div>
        )}
      </div>

      {/* 🧭 Toggle */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40">
        <button
          onClick={() => setView(view === "grid" ? "map" : "grid")}
          className="flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-black px-6 py-3 rounded-full shadow-xl"
        >
          {view === "grid" ? (
            <>
              <MapIcon size={18} />
              Map
            </>
          ) : (
            <>
              <List size={18} />
              List
            </>
          )}
        </button>
      </div>
    </div>
  );
}
