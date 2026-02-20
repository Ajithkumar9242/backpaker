import { configureStore } from "@reduxjs/toolkit"
import themeReducer from "../features/theme/themeSlice"
import tripsReducer from "../features/trips/tripsSlice"
import chatReducer from "../features/chat/chatSlice"
import authReducer from "../features/auth/authSlice"
import preferencesReducer from "../features/preferences/preferencesSlice"
import notificationsReducer from "../features/notifications/notificationsSlice"

export default configureStore({
  reducer: {
    theme: themeReducer,
    trips: tripsReducer,
    chat: chatReducer,
    auth: authReducer,
    preferences: preferencesReducer,
    notifications: notificationsReducer
  },
})
