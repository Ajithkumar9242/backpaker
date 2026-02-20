import { Routes, Route } from "react-router-dom"
import MainLayout from "../components/layout/MainLayout"
import ProtectedRoute from "../features/auth/ProtectedRoute"
import { Suspense, lazy } from "react"


// 🔥 Lazy-loaded pages
const Onboarding = lazy(() => import("../pages/Onboarding"))
const Home = lazy(() => import("../pages/Home"))
const Discover = lazy(() => import("../pages/Discover"))
const TripDetails = lazy(() => import("../pages/TripDetails"))
const Profile = lazy(() => import("../pages/Profile"))
const Settings = lazy(() => import("../pages/Settings"))
const SavedTrips = lazy(() => import("../pages/SavedTrips"))
const MyTrips = lazy(() => import("../pages/MyTrips"))
const Feed = lazy(() => import("../pages/Feed"))
const Chat = lazy(() => import("../pages/Chat"))
const ChatConversation = lazy(() => import("../pages/ChatConversation"))
const Notifications = lazy(() => import("../pages/Notifications"))
const Gamification = lazy(() => import("../pages/Gamification"))
const ProMembership = lazy(() => import("../pages/ProMembership"))
const Login = lazy(() => import("../pages/Login"))
const Register = lazy(() => import("../pages/Register"))
const Booking = lazy(() => import("../pages/Booking"))
const ChangePassword = lazy(() => import("../pages/ChangePassword"))
const BookingSuccess = lazy(() => import("../pages/BookingSuccess"))


// ✨ Premium fallback loader
function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
      <div className="flex flex-col items-center gap-4 animate-pulse">
        <div className="w-14 h-14 rounded-2xl bg-gray-200 dark:bg-slate-800" />
        <div className="h-3 w-32 bg-gray-200 dark:bg-slate-800 rounded" />
      </div>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>

        {/* 🌍 Public */}
        <Route path="/" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 📱 App Layout */}
        <Route element={<MainLayout />}>

          <Route path="/home" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/trip/:id" element={<TripDetails />} />

          <Route path="/saved" element={<SavedTrips />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/chat/:id" element={<ChatConversation />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/achievements" element={<Gamification />} />
          <Route path="/pro" element={<ProMembership />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/booking-success" element={<BookingSuccess />} />

          {/* 🔐 Protected */}
          <Route
            path="/my-trips"
            element={
              <ProtectedRoute>
                <MyTrips />
              </ProtectedRoute>
            }
          />

          <Route
            path="/booking/:id"
            element={
              <ProtectedRoute>
                <Booking />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

        </Route>
      </Routes>
    </Suspense>
  )
}
