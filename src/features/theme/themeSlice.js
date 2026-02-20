// import { createSlice } from "@reduxjs/toolkit"

// const savedTheme = localStorage.getItem("darkMode") === "true"

// const themeSlice = createSlice({
//   name: "theme",
//   initialState: { darkMode: savedTheme },
//   reducers: {
//     toggleTheme: (state) => {
//       state.darkMode = !state.darkMode
//       localStorage.setItem("darkMode", state.darkMode)
//     }
//   }
// })

// export const { toggleTheme } = themeSlice.actions
// export default themeSlice.reducer
import { createSlice } from "@reduxjs/toolkit"

const storedTheme = localStorage.getItem("darkMode")

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    darkMode: storedTheme ? JSON.parse(storedTheme) : false
  },
  reducers: {
    toggleTheme: (state) => {
      state.darkMode = !state.darkMode
      localStorage.setItem("darkMode", JSON.stringify(state.darkMode))
    }
  }
})

export const { toggleTheme } = themeSlice.actions
export default themeSlice.reducer
