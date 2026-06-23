import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import LocationsAPI from '../services/LocationsAPI'
import EventsAPI from '../services/EventsAPI'
import Event from '../components/Event'
import '../css/LocationEvents.css'

const LocationEvents = () => {
    const { id } = useParams()
    const [location, setLocation] = useState(null)
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const locationData = await LocationsAPI.getLocationById(id)
                const eventsData = await EventsAPI.getEventsByLocationId(id)
                setLocation(locationData)
                setEvents(eventsData)
            } catch (err) {
                setError('Failed to load location data.')
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [id])

    if (loading) return <p className='status-message'>Loading...</p>
    if (error) return <p className='status-message'>{error}</p>
    if (!location) return <p className='status-message'>Location not found.</p>

    return (
        <div className='location-events'>
            <header>
                {location.image_url && (
                    <div className='location-image'>
                        <img src={location.image_url} alt={location.name} />
                    </div>
                )}

                <div className='location-info'>
                    <h2>{location.name}</h2>
                    <p>{location.description}</p>
                    <p><strong>Neighborhood:</strong> {location.neighborhood}</p>
                    <Link to='/'>← Back to Map</Link>
                </div>
            </header>

            <main>
                {events.length > 0
                    ? events.map((event) => (
                        <Event
                            key={event.id}
                            title={event.title}
                            description={event.description}
                            eventDate={event.event_date}
                            category={event.category}
                        />
                    ))
                    : <h2>No events scheduled at this location yet!</h2>
                }
            </main>
        </div>
    )
}

export default LocationEvents
