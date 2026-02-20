import { createSlice } from "@reduxjs/toolkit"
import { loadState, saveState } from "../../utils/localStorage"

const initial = loadState("notifications", {
  items: [
    { id: 1, title: "Price Drop ✨", read: false },
    { id: 2, title: "New Trip Available 🌍", read: false }
  ]
})

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: initial,
  reducers: {
    markAllRead: (state) => {
      state.items.forEach(n => (n.read = true))
      saveState("notifications", state)
    }
  }
})

export const { markAllRead } = notificationsSlice.actions
export default notificationsSlice.reducer
