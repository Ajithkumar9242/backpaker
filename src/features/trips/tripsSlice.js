import { createSlice } from "@reduxjs/toolkit"
import tripsData from "../../data/trips"
import { loadState, saveState } from "../../utils/localStorage"

const persisted = loadState("tripsState", {
  savedTrips: [],
  myTrips: [],
  reviews: {}
})

const tripsSlice = createSlice({
  name: "trips",
  initialState: {
    trips: tripsData,
    savedTrips: persisted.savedTrips,
    myTrips: persisted.myTrips,
    reviews: persisted.reviews
  },
  reducers: {
    saveTrip: (state, action) => {
      const id = action.payload

      state.savedTrips = state.savedTrips.includes(id)
        ? state.savedTrips.filter(t => t !== id)
        : [...state.savedTrips, id]

      saveState("tripsState", {
        savedTrips: state.savedTrips,
        myTrips: state.myTrips,
        reviews: state.reviews
      })
    },

    bookTrip: (state, action) => {
      const trip = state.trips.find(t => t.id === action.payload)
      if (!trip) return

      state.myTrips.push(trip)

      saveState("tripsState", {
        savedTrips: state.savedTrips,
        myTrips: state.myTrips,
        reviews: state.reviews
      })
    },
removeTrip: (state, action) => {
  state.myTrips = state.myTrips.filter(t => t.id !== action.payload)
}
,
    addReview: (state, action) => {
      const { tripId, review } = action.payload

      if (!state.reviews[tripId]) state.reviews[tripId] = []
      state.reviews[tripId].push(review)

      saveState("tripsState", {
        savedTrips: state.savedTrips,
        myTrips: state.myTrips,
        reviews: state.reviews
      })
    }
  }
})

export const { saveTrip, bookTrip, addReview, removeTrip } = tripsSlice.actions
export default tripsSlice.reducer
