require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const User = require('./models/User');
const Vehicle = require('./models/Vehicle');
const Booking = require('./models/Booking');
const Review = require('./models/Review');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ridelend';
const SALT_ROUNDS = 12;

const SEED_USERS = [
  { name: 'Arjun Sharma',   email: 'user@ridelend.in',     password: 'User@1234',     role: 'user'     },
  { name: 'Priya Mehta',    email: 'provider@ridelend.in', password: 'Provider@1234', role: 'provider' },
  { name: 'Rahul Verma',    email: 'admin@ridelend.in',    password: 'Admin@1234',    role: 'admin'    }
];

async function hashPassword(plain) {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

async function dropCollections(conn) {
  const collections = Object.keys(conn.collections);
  for (const name of collections) {
    try {
      await conn.collections[name].drop();
      console.log(`  Dropped collection: ${name}`);
    } catch (err) {
      // Collection may not exist yet — safe to ignore
      if (err.message !== 'ns not found') throw err;
    }
  }
}

async function seed() {
  let conn;

  try {
    console.log('[1/5] Connecting to MongoDB...');
    conn = await mongoose.connect(MONGO_URI);
    console.log(`      Connected: ${MONGO_URI}`);

    console.log('[2/5] Dropping existing collections...');
    await dropCollections(mongoose.connection);

    console.log('[3/5] Seeding users...');
    const hashedUsers = await Promise.all(
      SEED_USERS.map(async (u) => ({
        ...u,
        password: await hashPassword(u.password)
      }))
    );
    const users = await User.insertMany(hashedUsers);
    const [rentalUser, provider, admin] = users;
    console.log(`      Inserted ${users.length} users`);
    console.log(`        user     → ${rentalUser.email}`);
    console.log(`        provider → ${provider.email}`);
    console.log(`        admin    → ${admin.email}`);

    console.log('[4/5] Seeding vehicles...');
    const vehicleDocs = [
      {
        owner: provider._id,
        brand: 'Maruti Suzuki',
        model: 'Swift',
        vehicleType: 'car',
        pricePerDay: 1200,
        imageUrls: [
          'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
          'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800'
        ],
        isVerified: true
      },
      {
        owner: provider._id,
        brand: 'Royal Enfield',
        model: 'Classic 350',
        vehicleType: 'bike',
        pricePerDay: 700,
        imageUrls: [
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
        ],
        isVerified: true
      },
      {
        owner: provider._id,
        brand: 'Honda',
        model: 'Activa 6G',
        vehicleType: 'scooter',
        pricePerDay: 350,
        imageUrls: [
          'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800'
        ],
        isVerified: false
      },
      {
        owner: provider._id,
        brand: 'Tata',
        model: 'Ace EV',
        vehicleType: 'van',
        pricePerDay: 2500,
        imageUrls: [
          'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800'
        ],
        isVerified: true
      }
    ];

    const vehicles = await Vehicle.insertMany(vehicleDocs);
    console.log(`      Inserted ${vehicles.length} vehicles`);
    vehicles.forEach((v) =>
      console.log(`        ₹${v.pricePerDay}/day → ${v.brand} ${v.model} (${v.vehicleType})`)
    );

    console.log('[5/5] Seed complete. Summary:');
    console.log(`      Users:    ${users.length}`);
    console.log(`      Vehicles: ${vehicles.length}`);
    console.log('');
    console.log('  Login credentials:');
    SEED_USERS.forEach((u) =>
      console.log(`    [${u.role.padEnd(8)}] ${u.email}  /  ${u.password}`)
    );

  } catch (err) {
    console.error('[SEED ERROR]', err.message);
    process.exitCode = 1;
  } finally {
    if (conn) {
      await mongoose.connection.close();
      console.log('\n  MongoDB connection closed.');
    }
  }
}

seed();
