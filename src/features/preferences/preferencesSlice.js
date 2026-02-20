import { createSlice } from "@reduxjs/toolkit"
import { loadState, saveState } from "../../utils/localStorage"

const preferencesSlice = createSlice({
  name: "preferences",
  initialState: loadState("preferences", {
    push: true,
    updates: true,
    promotions: false
  }),
  reducers: {
    togglePreference: (state, action) => {
      const key = action.payload
      state[key] = !state[key]
      saveState("preferences", state)
    }
  }
})

export const { togglePreference } = preferencesSlice.actions
export default preferencesSlice.reducer
