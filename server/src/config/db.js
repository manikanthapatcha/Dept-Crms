const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 3000
        });
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.warn(`⚠️ Warning: MongoDB connection failed (${error.message}). Starting In-Memory fallback...`);
        try {
            const { MongoMemoryServer } = require('mongodb-memory-server');
            const mongoServer = await MongoMemoryServer.create();
            const uri = mongoServer.getUri();
            
            process.env.MONGODB_URI = uri;
            
            const conn = await mongoose.connect(uri);
            console.log(`✅ In-Memory MongoDB Connected: ${conn.connection.host}`);
            
            const { spawn } = require('child_process');
            const path = require('path');
            console.log(`🌱 Seeding in-memory database...`);
            const seeder = spawn('node', [path.join(__dirname, '../scripts/seed.js')], { env: process.env, stdio: 'inherit' });
            seeder.on('close', (code) => {
                 console.log(`✅ Seeding complete. Ready for login.`);
            });
        } catch (memErr) {
            console.error(`❌ In-Memory connection failed: ${memErr.message}`);
            process.exit(1);
        }
    }
};

module.exports = connectDB;
