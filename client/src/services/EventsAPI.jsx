const getAllEvents = async () => {
    const response = await fetch('/api/events')
    const data = await response.json()
    return data
}

const getEventsByLocationId = async (locationId) => {
    const response = await fetch(`/api/locations/${locationId}/events`)
    const data = await response.json()
    return data
}

const EventsAPI = { getAllEvents, getEventsByLocationId }

export default EventsAPI
