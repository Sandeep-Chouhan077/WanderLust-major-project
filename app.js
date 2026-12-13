const express = require("express");
const app = express();
const mongoose = require("mongoose");
const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

main()
.then((res)=>{
    console.log(res);
})
.catch((err)=>{
    console.log(err);
});


async function main(){
    await mongoose.connect(mongo_url);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")));


// Root Route
app.get("/", async(req, res)=>{
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings});
});

// Index Route
app.get("/listings", async (req, res) => {
    try {
        const allListings = await Listing.find({});

        res.render("listings/index.ejs", { allListings });
    } catch (err) {
        console.log(err);
        res.send("Something went wrong");
    }
});

//New Route
app.get("/listings/new", async (req,res)=>{
    res.render("listings/new.ejs");
});

// Show Route
app.get("/listings/:id", async (req, res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", {listing});
});


// Create Route
app.post("/listings", async (req,res)=>{
    // let {title, description, image, price, country, location} = res.body;
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
});

//Edit Route
app.get("/listings/:id/edit", async (req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", {listing});
});

// Update Route
app.put("/listings/:id", async (req, res) => {
    let { id } = req.params;

    console.log(req.body);

    await Listing.findByIdAndUpdate(id, {
        ...req.body.listing
    });

    res.redirect(`/listings/${id}`);
});


// Delete Route
app.delete("/listings/:id", async (req, res) =>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
});
// Test Listing
/* app.get("/testlisting", async (req,res)=>{
    let sampleListing = new Listing({
        title: "Nature",
        description: "By the nature",
        price: 1000,
        location:"India",
        contry: "India",
    });
    await sampleListing.save();
    console.log("saple was saved");
    res.send("Successful testing");
}); */

app.listen(8080, ()=>{
    console.log("Server is listning to port 8080");
});