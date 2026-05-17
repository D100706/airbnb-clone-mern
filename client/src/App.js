import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import PropertyCard from "./components/PropertyCard";
import AddProperty from "./components/AddProperty";

function App() {
    const [listings, setListings] = useState([]);

    // Fetch all properties
    const fetchListings = async() => {
        try {
            const response = await axios.get(
                "http://localhost:5002/api/listings"
            );

            setListings(response.data);
        } catch (error) {
            console.log("Error fetching listings:", error);
        }
    };

    // Load data on page load
    useEffect(() => {
        fetchListings();
    }, []);

    return ( <
        div >
        <
        Navbar / >

        <
        AddProperty fetchListings = { fetchListings }
        />

        <
        h1 style = {
            { textAlign: "center", marginTop: "20px" }
        } >
        Airbnb Properties <
        /h1>

        <
        div style = { styles.container } > {
            listings.map((listing) => ( <
                PropertyCard key = { listing._id }
                listing = { listing }
                fetchListings = { fetchListings }
                />
            ))
        } <
        /div> < /
        div >
    );
}

const styles = {
    container: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px",
        padding: "20px",
    },
};

export default App;