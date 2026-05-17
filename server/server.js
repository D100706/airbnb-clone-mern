const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* =========================
   MIDDLEWARE
========================= */

app.use(cors());
app.use(express.json());

/* =========================
   MONGODB CONNECTION
========================= */
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((err) => {
        console.log("MongoDB Connection Failed");
        console.log(err);
    });
/* =========================
   LISTING SCHEMA
========================= */

const listingSchema = new mongoose.Schema({
    title: String,
    location: String,
    price: Number,
    image: String,
    description: String,
});

const Listing = mongoose.model("Listing", listingSchema);

/* =========================
   HOME ROUTE
========================= */

app.get("/", (req, res) => {
    res.send("Airbnb Clone Backend Running");
});

/* =========================
   GET ALL LISTINGS
========================= */

app.get("/api/listings", async(req, res) => {
    try {
        const listings = await Listing.find();

        res.json(listings);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});

/* =========================
   ADD PROPERTY
========================= */

app.post("/api/listings/add", async(req, res) => {
    try {
        const newListing = new Listing(req.body);

        await newListing.save();

        res.status(201).json({
            message: "Property Added Successfully",
            listing: newListing,
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});

/* =========================
   DELETE PROPERTY
========================= */

app.delete("/api/listings/:id", async(req, res) => {
    try {
        await Listing.findByIdAndDelete(req.params.id);

        res.json({
            message: "Property Deleted Successfully",
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});

/* =========================
   SERVER
========================= */

const PORT = 5002;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});