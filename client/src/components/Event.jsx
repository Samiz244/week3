import React from 'react'
import '../css/Event.css'

const Event = ({ title, description, eventDate, category }) => {

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    return (
        <article className='event-information'>
            <div className='event-card-content'>
                <span className='event-category'>{category}</span>
                <h3>{title}</h3>
                <p className='event-date'>{formatDate(eventDate)}</p>
            </div>

            <div className='event-information-overlay'>
                <div className='text'>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <p className='event-date'>{formatDate(eventDate)}</p>
                </div>
            </div>
        </article>
    )
}

export default Event
