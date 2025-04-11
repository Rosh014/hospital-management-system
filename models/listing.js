const mongoose = require('mongoose');
const { Schema } = mongoose;

const listingSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    images: [{ type: String }],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing; //expport the Listing model