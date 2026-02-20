import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  chats: [
    {
      id: "c1",
      user: "Sarah Wilson",
      lastMessage: "See you in Bali! 🌴",
      messages: [
        { fromMe: false, text: "Hey Ajith!" },
        { fromMe: true, text: "Hi Sarah 👋" },
        { fromMe: false, text: "See you in Bali! 🌴" },
      ],
    },
    {
      id: "c2",
      user: "Travel Agency",
      lastMessage: "Your booking is confirmed",
      messages: [
        { fromMe: false, text: "Your booking is confirmed ✅" },
      ],
    },
  ],
  activeChatId: null,
}

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setActiveChat: (state, action) => {
      state.activeChatId = action.payload
    },
    sendMessage: (state, action) => {
  const { chatId, text, time } = action.payload
  const chat = state.chats.find(c => c.id === chatId)

  if (chat) {
    chat.messages.push({ fromMe: true, text, time })
    chat.lastMessage = text
  }
}

  },
})

export const { setActiveChat, sendMessage } = chatSlice.actions
export default chatSlice.reducer
