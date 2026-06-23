import pool from './database.js'

const dropTables = async () => {
    await pool.query('DROP TABLE IF EXISTS events')
    await pool.query('DROP TABLE IF EXISTS locations')
    console.log('Tables dropped.')
}

const createTables = async () => {
    await pool.query(`
        CREATE TABLE locations (
            id SERIAL PRIMARY KEY,
            name TEXT NOT NULL,
            description TEXT,
            image_url TEXT,
            neighborhood TEXT
        )
    `)

    await pool.query(`
        CREATE TABLE events (
            id SERIAL PRIMARY KEY,
            location_id INTEGER REFERENCES locations(id) ON DELETE CASCADE,
            title TEXT NOT NULL,
            description TEXT,
            event_date TIMESTAMP NOT NULL,
            category TEXT
        )
    `)
    console.log('Tables created.')
}

const seedData = async () => {
    await pool.query(`
        INSERT INTO locations (name, description, image_url, neighborhood) VALUES
        ('Addis Coffee House',       'A cozy house celebrating Ethiopian coffee culture and community.',             'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', 'Little Ethiopia'),
        ('Lalibela Cultural Center', 'A vibrant hub dedicated to Ethiopian arts, language, and history.',           'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=400', 'Midtown'),
        ('Meskel Market Hall',       'An open-air hall celebrating Ethiopian spices, food, and crafts.',           'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400', 'East Side'),
        ('Ethio Jazz Lounge',        'A stylish lounge showcasing the unique sounds of Ethiopian jazz and krar.', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400', 'Arts District')
    `)

    await pool.query(`
        INSERT INTO events (location_id, title, description, event_date, category) VALUES
        (1, 'Coffee Ceremony Workshop',    'Learn the traditional Ethiopian coffee ceremony from expert hosts.',             '2026-07-10 14:00:00', 'Workshop'),
        (1, 'Community Networking Brunch', 'Connect with the Ethiopian community over a delicious brunch spread.',          '2026-07-20 11:00:00', 'Networking'),
        (2, 'Amharic Language Exchange',   'Practice Amharic with native speakers in a fun, relaxed setting.',              '2026-07-12 17:00:00', 'Education'),
        (2, 'History of Lalibela Talk',    'A fascinating talk on the ancient rock-hewn churches of Lalibela.',             '2026-07-25 18:30:00', 'Education'),
        (3, 'Injera Cooking Class',        'Master the art of making injera, the staple Ethiopian flatbread.',              '2026-07-15 13:00:00', 'Cooking'),
        (3, 'Spice Tasting Tour',          'Explore the rich flavors and history of Ethiopian spices and berbere.',         '2026-08-01 15:00:00', 'Food'),
        (4, 'Ethiopian Jazz Night',        'Live performance featuring the soulful sounds of Ethiopian jazz.',              '2026-07-18 20:00:00', 'Music'),
        (4, 'Live Krar Music Night',       'An evening of mesmerizing traditional krar string instrument music.',           '2026-08-05 20:00:00', 'Music')
    `)
    console.log('Data seeded.')
}

const reset = async () => {
    try {
        await dropTables()
        await createTables()
        await seedData()
        console.log('Database reset complete!')
    } catch (err) {
        console.error('Error resetting database:', err)
    } finally {
        pool.end()
    }
}

reset()
