export function recommendTrips(trips, savedTrips) {
  if (!trips.length) return []

  if (savedTrips.length === 0) {
    return trips.slice(0, 3)
  }

  return trips
    .map(trip => {
      const score =
        trip.rating * 2 +
        (savedTrips.includes(trip.id) ? 5 : 0)

      return { ...trip, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
}
