const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title:{
        type: String,
        required: true
    },
    description: String,
    images:{
      type:String,
      default: "https://unsplash.com/photos/pileated-woodpecker-with-red-crest-on-tree-lPFoH8WGMbs",
      set: (v) => v===""? "https://unsplash.com/photos/pileated-woodpecker-with-red-crest-on-tree-lPFoH8WGMbs" : v,
    },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model('Listing', listingSchema);

module.exports = Listing;