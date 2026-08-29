const mongoose = require('mongoose');
const initData=require('./data.js');
const Listing = require('../models/listing.js');
const crypto = require('crypto');
global.crypto = crypto;

main().then(() => console.log('Connected to MongoDB')).catch(err => console.log(err));
    async function main() {
        await mongoose.connect('mongodb://localhost:27017/wanderlust');
    };
    const initDB=async()=>{
        await Listing.deleteMany({});
        await Listing.insertMany(initData.data);
        console.log("Data was initialized");
    };
    initDB();