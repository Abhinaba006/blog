const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, 'config', 'dev.env') });

const deleteDatabase = async () => {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URL, {
            useNewUrlParser: true,
            useCreateIndex: true,
            useUnifiedTopology: true,
            connectTimeoutMS: 30000,
            serverSelectionTimeoutMS: 30000,
            bufferTimeoutMS: 30000
        });

        console.log('Connected to MongoDB');
        console.log(`Database URL: ${process.env.MONGODB_URL}`);
        
        // Drop the database
        console.log('Dropping database...');
        await mongoose.connection.dropDatabase();
        
        console.log('✓ Database deleted successfully');
        process.exit(0);
    } catch (error) {
        console.error('✗ Error deleting database:', error.message);
        process.exit(1);
    }
};

deleteDatabase();
