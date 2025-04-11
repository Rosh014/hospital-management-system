const mongoose = require('mongoose');
const initdata = require('./Doctordata.js'); // Doctor sample data
const patientData = require('./pateintdata.js'); // Patient sample data
const staffData = require('./stffdata.js'); // Staff sample data
const { Doctor, Patient, Staff } = require('../models/listing'); // Import models

const MONGO_URL = "mongodb://localhost:27017/mydatabase";

async function main() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
    }
}

// Call the main function to connect to the database
main();

const initDB = async () => {
    try {
        // Clear existing data
        await Doctor.deleteMany({});
        await Patient.deleteMany({});
        await Staff.deleteMany({});

        // Insert sample data
        await Doctor.insertMany(initdata.Doctordata); // Insert sample doctor data
        await Patient.insertMany(patientData.patientdata); // Insert sample patient data
        await Staff.insertMany(staffData); // Insert sample staff data

        console.log('Database initialized with sample data');
    } catch (err) {
        console.error('Error initializing database:', err);
    }
};

initDB();