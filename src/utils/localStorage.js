export const loadState = (key, fallback) => {
  try {
    const serialized = localStorage.getItem(key)
    return serialized ? JSON.parse(serialized) : fallback
  } catch {
    return fallback
  }
}

export const saveState = (key, state) => {
  try {
    localStorage.setItem(key, JSON.stringify(state))
  } catch {}
}
