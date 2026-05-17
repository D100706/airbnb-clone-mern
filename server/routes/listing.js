const router = require("express").Router();

const Listing = require("../models/Listing");

/* =========================
   ADD LISTING
========================= */

router.post("/add", async(req, res) => {
    try {
        const newListing = new Listing({
            title: req.body.title,
            location: req.body.location,
            price: req.body.price,
            image: req.body.image,
            description: req.body.description,
        });

        await newListing.save();

        res.status(201).json({
            message: "Property Added Successfully",
        });
    } catch (error) {
        res.status(500).json(error);
    }
});

/* =========================
   GET ALL LISTINGS
========================= */

router.get("/", async(req, res) => {
    try {
        const listings = await Listing.find();

        res.status(200).json(listings);
    } catch (error) {
        res.status(500).json(error);
    }
});

module.exports = router;