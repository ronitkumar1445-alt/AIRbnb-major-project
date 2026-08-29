const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Listing = require('./models/listing.js');
const crypto = require('crypto');
global.crypto = crypto;
const path =require('path');
const methodOverride = require('method-override');
const initData=require('./init/data.js');
const ejsMate = require('ejs-mate');
const wrapAsync =require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");
const {listingSchema}=require("./schema.js");


  

 


     main().then(() => console.log('Connected to MongoDB')).catch(err => console.log(err));
    async function main() {
        await mongoose.connect('mongodb://localhost:27017/wanderlust');
    };

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride('_method'));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

app.get('/', (req, res) => {
    res.send('Hello World');
});

const validateListing = (req,res,next)=>{
     let { error }=listingSchema.validate(req.body);
    console.log(result);
    if(result.error){
        let errMsg = error.details.map((el)=> el.message).join(".");
        throw new ExpressError(400,error.msg);
    } else{
        next();
    }

}

//index route for listings
app.get('/listings', wrapAsync (async (req, res) => {
  const allListings = await Listing.find({});
        res.render('listings/index.ejs', { allListings })
}));
//create route for listings
app.get('/listings/new', (req, res) => {
    res.render('listings/new.ejs');
});
app.post('/listings', validateListing,wrapAsync( async (req, res,next) => { 
    
    let listing=req.body.listing;
    const newlisting = new Listing(listing);
    await newlisting.save();
    res.redirect("/listings");
    
})
);
//edit route for listings
app.get('/listings/:id/edit',wrapAsync( async (req, res) => {
    let {id}=req.params
    const listing = await Listing.findById(id);
    res.render('listings/edit.ejs', { listing });
})); 
//update route for listings
app.put('/listings/:id',validateListing, wrapAsync( async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndUpdate(id, req.body.listing);
    res.redirect(`/listings/${id}`);
}));
//delete route for listings
app.delete('/listings/:id', wrapAsync(async (req, res) => {
    const {id} = req.params;
    let deleteC = await Listing.findByIdAndDelete(id);
    console.log(deleteC);
    res.redirect('/listings');
}));


//read route for listings
app.get('/listings/:id', async (req, res) => {
    let {id}=req.params;
    const listing = await Listing.findById(id);
    res.render('listings/show.ejs', { listing });
});
app.get('/textListings', wrapAsync(async (req, res) => {
    let sampleLestings= new Listing({
        title: "Sample Listing",
        description: "This is a sample listing",
        price: 100,
        location: "New York",
        country: "USA"
    })
    await sampleLestings.save();
    console.log("sample was saved");
    res.send('Sample listing successful');
}));
app.all("/*splat",(req,res,next)=>{
    next(new ExpressError(404, "page not found"))
});
app.use((err,req,res,next)=>{
    let {statusCode=500,message="some went wrong"}=err;
    res.render("error.ejs",{message});
});
app.listen(8080, () => {
    console.log('Server is running on port 8080');
});