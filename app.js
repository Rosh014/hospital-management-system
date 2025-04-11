const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Listing = require('./models/listing'); // Import the Listing model

//connect to MongoDB database
const MONGO_URL = "mongodb://localhost:27017/mydatabase";

async function main() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error(err);
    }
}

// Call the main function to connect to the database
main();

//create API
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// creat route for listing
app.get('/testlistings', async(req, res) => {
    let sampleListing = new Listing({
        title: 'Sample Listing',
        description: 'This is a sample listing.',
        price: 100,
        location: 'New York',
        images: ['image1.jpg', 'image2.jpg']
    });
    await sampleListing.save()
       console .log('Listing was successfully');
       res.send('Listing saved successfully');
});

// start server
app.listen(8080, () => {
    console.log('Server is running on port 8080');
});