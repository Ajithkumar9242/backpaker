import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import { useNavigate } from "react-router-dom"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { ArrowRight, Star, MapPin, Navigation } from "lucide-react"

// 🎯 Optimized Marker (lighter + dark mode safe)
const createPriceMarker = (price) => {
  return L.divIcon({
    className: "custom-map-marker",
    html: `
      <div class="relative">
        <div class="
          bg-white text-slate-800 font-bold px-3 py-1.5 
          rounded-full shadow border border-gray-200 
          text-xs whitespace-nowrap flex items-center justify-center gap-1
        ">
          ₹${price}
        </div>
        <div class="
          absolute -bottom-1 left-1/2 -translate-x-1/2 
          w-2 h-2 bg-white rotate-45 
          border-r border-b border-gray-200
        "></div>
      </div>
    `,
    iconSize: [60, 40],
    iconAnchor: [30, 40],
    popupAnchor: [0, -45]
  })
}

export default function RealMap({ trips, selectedTrip, setSelectedTrip }) {
  const navigate = useNavigate()

  return (
    <div className="
      relative h-[60vh] w-full rounded-[2rem] overflow-hidden 
      shadow-inner border 
      border-gray-200 dark:border-slate-800 
      bg-gray-50 dark:bg-slate-900
      z-0
    ">
        
      <MapContainer 
        center={[20, 0]} 
        zoom={2} 
        scrollWheelZoom={false}
        className="h-full w-full outline-none"
        style={{ background: "#f8fafc" }}
      >
        {/* 🌍 Map Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {trips.map(trip => (
          <Marker 
            key={trip.id} 
            position={[trip.lat, trip.lng]} 
            icon={createPriceMarker(trip.price)}
            eventHandlers={{
              click: () => setSelectedTrip && setSelectedTrip(trip.id)
            }}
          >
            <Popup 
              className="custom-leaflet-popup"
              closeButton={false} 
              minWidth={240}
              maxWidth={240}
            >
              <div
                onClick={() => navigate(`/trip/${trip.id}`)}
                className="cursor-pointer group rounded-xl overflow-hidden"
              >
                {/* 🖼 Image */}
                <div className="relative h-28 w-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
                  {trip.image ? (
                    <img 
                      src={trip.image} 
                      alt={trip.title} 
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center bg-blue-50 dark:bg-slate-700 text-blue-200">
                      <MapPin size={32} />
                    </div>
                  )}

                  <div className="
                    absolute top-2 right-2 
                    bg-white/95 dark:bg-slate-900/90 
                    backdrop-blur-sm px-2 py-0.5 rounded-full 
                    text-[10px] font-bold 
                    text-slate-800 dark:text-white 
                    flex items-center gap-1 shadow-sm
                  ">
                    <Star size={10} className="fill-orange-400 text-orange-400" />
                    {trip.rating}
                  </div>
                </div>

                {/* 📄 Content */}
                <div className="p-3 bg-white dark:bg-slate-900">
                  <h3 className="
                    font-bold text-slate-800 dark:text-white 
                    text-sm mb-0.5 line-clamp-1 
                    group-hover:text-blue-600 transition-colors
                  ">
                    {trip.title}
                  </h3>

                  <div className="
                    flex items-center 
                    text-slate-500 dark:text-slate-400 
                    text-[11px] mb-2 font-medium
                  ">
                    <MapPin size={10} className="mr-1 text-slate-400" />
                    {trip.location}
                  </div>

                  <div className="
                    flex items-center justify-between mt-2 pt-2 
                    border-t border-gray-50 dark:border-slate-800
                  ">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">
                      ₹{trip.price}
                    </span>

                    <div className="
                      flex items-center gap-1 text-[10px] font-bold 
                      text-blue-600 dark:text-blue-400 
                      bg-blue-50 dark:bg-blue-500/10 
                      px-2 py-1 rounded-md 
                      group-hover:bg-blue-600 group-hover:text-white 
                      transition-colors
                    ">
                      View <ArrowRight size={10} />
                    </div>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* 🧭 Floating Compass */}
      <div className="absolute top-4 right-4 z-[400] pointer-events-none">
        <div className="
          bg-white/80 dark:bg-slate-900/80 
          backdrop-blur p-2 rounded-full 
          shadow border border-white/50 dark:border-slate-700 
          text-slate-800 dark:text-white
        ">
          <Navigation size={20} className="fill-current text-blue-600 dark:text-blue-400" />
        </div>
      </div>
    </div>
  )
}
