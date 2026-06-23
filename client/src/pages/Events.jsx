import React, { useState, useEffect } from 'react'
import EventsAPI from '../services/EventsAPI'
import Event from '../components/Event'

const Events = () => {
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const data = await EventsAPI.getAllEvents()
                setEvents(data)
            } catch (err) {
                setError('Failed to load events.')
            } finally {
                setLoading(false)
            }
        }
        fetchEvents()
    }, [])

    if (loading) return <p className='status-message'>Loading events...</p>
    if (error) return <p className='status-message'>{error}</p>

    return (
        <div className='events-page'>
            <h2>All Upcoming Events</h2>
            <div className='events-grid'>
                {events.map((event) => (
                    <Event
                        key={event.id}
                        title={event.title}
                        description={event.description}
                        eventDate={event.event_date}
                        category={event.category}
                    />
                ))}
            </div>
        </div>
    )
}

export default Events
