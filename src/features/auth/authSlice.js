import { createSlice } from "@reduxjs/toolkit"

const storedUser = localStorage.getItem("user")

const authSlice = createSlice({
  name: "auth",
initialState: {
  user: storedUser ? JSON.parse(storedUser) : null,
  isAuthenticated: !!storedUser,
  passwordError: null
}
,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = true
      localStorage.setItem("user", JSON.stringify(action.payload))
    },

    registerSuccess: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = true
      localStorage.setItem("user", JSON.stringify(action.payload))
    },

    updateProfile: (state, action) => {
  state.user = { ...state.user, ...action.payload }
  localStorage.setItem("user", JSON.stringify(state.user))
},
changePassword: (state, action) => {
  const { currentPassword, newPassword } = action.payload

  // Fake validation (since no backend)
  if (state.user?.password !== currentPassword) {
    state.passwordError = "Current password is incorrect"
    return
  }

  state.user.password = newPassword
  state.passwordError = null

  localStorage.setItem("user", JSON.stringify(state.user))
},
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      localStorage.removeItem("user")
    }
  }
})

export const { loginSuccess, registerSuccess, updateProfile, changePassword, logout } = authSlice.actions


export default authSlice.reducer
