import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

export default function DatePickerModal({ onClose, onSave }) {
  const today = new Date()

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  )

  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)

  /* ---------------- Helpers ---------------- */

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate()

  const firstDayOffset = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay()

  const monthLabel = currentMonth.toLocaleString("default", {
    month: "long",
    year: "numeric",
  })

  const isPastDay = (day) => {
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    )
    return date < today.setHours(0, 0, 0, 0)
  }

  const isSelected = (day) =>
    day === startDate || day === endDate

  const isInRange = (day) =>
    startDate && endDate && day > startDate && day < endDate

  /* ---------------- Selection Logic ---------------- */

  const handleSelect = (day) => {
    if (isPastDay(day)) return

    if (!startDate) {
      setStartDate(day)
      return
    }

    if (!endDate) {
      if (day < startDate) {
        setEndDate(startDate)
        setStartDate(day)
      } else {
        setEndDate(day)
      }
      return
    }

    // Restart selection
    setStartDate(day)
    setEndDate(null)
  }

  /* ---------------- Month Nav ---------------- */

  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    )
  }

  const prevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    )
  }

  /* ---------------- Save ---------------- */

  const handleSave = () => {
    if (!startDate || !endDate) return

    const start = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      startDate
    )

    const end = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      endDate
    )

    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24))

    onSave?.({ startDate: start, endDate: end, nights })
    onClose()
  }

  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">

      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />

      {/* Modal */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="relative bg-white dark:bg-slate-900 w-full sm:w-[420px] rounded-t-[2rem] sm:rounded-[2rem] p-6 shadow-2xl border border-gray-100 dark:border-slate-800"
      >

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold dark:text-white">
            Select Dates
          </h3>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-gray-100 dark:bg-slate-800"
          >
            <X size={18} />
          </button>
        </div>

        {/* Month Navigation */}
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={prevMonth}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            <ChevronLeft size={20} />
          </button>

          <span className="text-sm font-bold dark:text-white">
            {monthLabel}
          </span>

          <button
            onClick={nextMonth}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7 text-center mb-2">
          {weekDays.map(day => (
            <span
              key={day}
              className="text-[10px] font-bold text-slate-400"
            >
              {day}
            </span>
          ))}
        </div>

        {/* Days Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={monthLabel}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-7 gap-y-2"
          >
            {Array.from({ length: firstDayOffset }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const disabled = isPastDay(day)
              const selected = isSelected(day)
              const inRange = isInRange(day)

              return (
                <div
                  key={day}
                  className={`flex justify-center py-1 rounded-xl ${
                    inRange ? "bg-blue-50 dark:bg-blue-900/20" : ""
                  }`}
                >
                  <motion.button
                    whileTap={{ scale: disabled ? 1 : 0.9 }}
                    whileHover={{ scale: disabled ? 1 : 1.05 }}
                    onClick={() => handleSelect(day)}
                    disabled={disabled}
                    className={`
                      w-9 h-9 rounded-full text-sm transition
                      ${
                        disabled
                          ? "text-slate-300 cursor-not-allowed"
                          : selected
                          ? "bg-blue-600 text-white shadow-lg"
                          : "hover:bg-gray-100 dark:hover:bg-slate-800"
                      }
                    `}
                  >
                    {day}
                  </motion.button>
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <div className="border-t border-gray-100 dark:border-slate-800 mt-6 pt-4 flex justify-between items-center">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">
              Selected
            </p>
            <p className="text-sm font-bold dark:text-white">
              {startDate && endDate
                ? `${startDate} – ${endDate}`
                : startDate
                ? `${startDate} – ?`
                : "No dates"}
            </p>
          </div>

          <motion.button
            whileHover={{ scale: startDate && endDate ? 1.05 : 1 }}
            whileTap={{ scale: startDate && endDate ? 0.95 : 1 }}
            onClick={handleSave}
            disabled={!startDate || !endDate}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition ${
              startDate && endDate
                ? "bg-slate-900 text-white shadow-xl"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Save Dates
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
