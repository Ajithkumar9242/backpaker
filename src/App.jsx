import { useSelector } from "react-redux"
import { useEffect } from "react"
import AppRoutes from "./routes/AppRoutes"

export default function App() {
  const { darkMode } = useSelector(state => state.theme)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-black dark:text-white transition-colors">
      <AppRoutes />
    </div>
  )
}
