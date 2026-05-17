import React from "react";
import axios from "axios";

function PropertyCard({ listing, fetchListings }) {
    // Prevent crash if listing is undefined
    if (!listing) {
        return null;
    }

    // Delete property
    const deleteProperty = async() => {
        try {
            await axios.delete(
                `http://localhost:5002/api/listings/${listing._id}`
            );

            alert("Property Deleted Successfully");

            fetchListings();
        } catch (error) {
            console.log(error);
        }
    };

    return ( <
        div style = { styles.card } >
        <
        img src = { listing.image }
        alt = { listing.title }
        style = { styles.image }
        />

        <
        div style = { styles.content } >
        <
        h2 > { listing.title } < /h2>

        <
        p >
        <
        strong > Location: < /strong> {listing.location} < /
        p >

        <
        p >
        <
        strong > Price: < /strong> ₹{listing.price} < /
        p >

        <
        p > { listing.description } < /p>

        <
        button onClick = { deleteProperty }
        style = { styles.button } >
        Delete <
        /button> < /
        div > <
        /div>
    );
}

const styles = {
    card: {
        width: "300px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
    },

    image: {
        width: "100%",
        height: "200px",
        objectFit: "cover",
    },

    content: {
        padding: "15px",
    },

    button: {
        backgroundColor: "#ff385c",
        color: "white",
        border: "none",
        padding: "10px 15px",
        borderRadius: "6px",
        cursor: "pointer",
        marginTop: "10px",
    },
};

export default PropertyCard;