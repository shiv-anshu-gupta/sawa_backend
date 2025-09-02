const client = require("./connect");
const createTables = async () => {
  try {
    await client.connect();

    // USERS
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        phone TEXT NOT NULL UNIQUE,
        role TEXT DEFAULT 'buyer',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // PROPERTIES
    await client.query(`
      CREATE TABLE IF NOT EXISTS properties (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT DEFAULT 'available',
        type TEXT NOT NULL CHECK (type = ANY (ARRAY['rent','sale'])),
        sub_type TEXT,
        rooms INTEGER,
        area TEXT,
        price INTEGER NOT NULL,
        images TEXT[],
        video TEXT,
        floor_plan TEXT,
        address TEXT,
        city TEXT,
        state TEXT,
        country TEXT,
        latitude TEXT,
        longitude TEXT,
        age TEXT,
        bedrooms INTEGER,
        bathrooms INTEGER,
        features TEXT[],
        name TEXT,
        username TEXT,
        email TEXT,
        phone TEXT,
        nearby JSONB,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        listed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        beegha NUMERIC,
        acres NUMERIC
      );
    `);

    // TOURS
    await client.query(`
      CREATE TABLE IF NOT EXISTS tours (
        id SERIAL PRIMARY KEY,
        user_id INTEGER,
        property_id INTEGER REFERENCES properties(id) ON DELETE CASCADE,
        tour_date DATE NOT NULL,
        tour_time TIME NOT NULL,
        message TEXT,
        status TEXT DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // WISHLIST
    await client.query(`
      CREATE TABLE IF NOT EXISTS wishlist (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        property_id INTEGER NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT wishlist_user_id_property_id_key UNIQUE (user_id, property_id)
      );
    `);

    // MESSAGES
    await client.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        message TEXT NOT NULL,
        sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // TESTIMONIALS
    await client.query(`
      CREATE TABLE IF NOT EXISTS testimonials (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        location TEXT,
        message TEXT NOT NULL,
        rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
        image_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // PROPERTY REQUESTS
    await client.query(`
      CREATE TABLE IF NOT EXISTS property_requests (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        description TEXT,
        request_status TEXT DEFAULT 'pending',
        type TEXT NOT NULL CHECK (type = ANY (ARRAY['rent','sale'])),
        sub_type TEXT,
        rooms INTEGER,
        area TEXT,
        price INTEGER NOT NULL,
        beegha INTEGER,
        acres INTEGER,
        images TEXT[],
        video TEXT,
        floor_plan TEXT,
        address TEXT,
        city TEXT,
        state TEXT,
        country TEXT,
        latitude TEXT,
        longitude TEXT,
        age INTEGER,
        bedrooms INTEGER,
        bathrooms INTEGER,
        features TEXT[],
        nearby JSONB,
        name TEXT,
        username TEXT,
        email TEXT,
        phone TEXT,
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status TEXT
      );
    `);

    console.log("✅ All tables created successfully!");
  } catch (err) {
    console.error("❌ Error creating tables:", err);
  } finally {
    await client.end();
  }
};

createTables();
