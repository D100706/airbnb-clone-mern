import React, { useState } from "react";
import axios from "axios";

function AddProperty() {
    const [title, setTitle] = useState("");
    const [location, setLocation] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async(e) => {
        e.preventDefault();

        try {
            await axios.post("http://localhost:5002/api/listings/add", {
                title,
                location,
                price,
                image,
                description,
            });

            alert("Property Added Successfully");

            setTitle("");
            setLocation("");
            setPrice("");
            setImage("");
            setDescription("");

            window.location.reload();

        } catch (error) {
            console.log(error);
            alert("Error Adding Property");
        }
    };

    return ( <
        div style = { styles.container } >
        <
        h2 > Add New Property < /h2>

        <
        form onSubmit = { handleSubmit }
        style = { styles.form } >
        <
        input type = "text"
        placeholder = "Property Title"
        value = { title }
        onChange = {
            (e) => setTitle(e.target.value)
        }
        required style = { styles.input }
        />

        <
        input type = "text"
        placeholder = "Location"
        value = { location }
        onChange = {
            (e) => setLocation(e.target.value)
        }
        required style = { styles.input }
        />

        <
        input type = "number"
        placeholder = "Price"
        value = { price }
        onChange = {
            (e) => setPrice(e.target.value)
        }
        required style = { styles.input }
        />

        <
        input type = "text"
        placeholder = "Image URL"
        value = { image }
        onChange = {
            (e) => setImage(e.target.value)
        }
        required style = { styles.input }
        />

        <
        textarea placeholder = "Description"
        value = { description }
        onChange = {
            (e) => setDescription(e.target.value)
        }
        required style = { styles.textarea }
        />

        <
        button type = "submit"
        style = { styles.button } >
        Add Property <
        /button> < /
        form > <
        /div>
    );
}

const styles = {
    container: {
        width: "400px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
    },

    form: {
        display: "flex",
        flexDirection: "column",
    },

    input: {
        marginBottom: "15px",
        padding: "10px",
        fontSize: "16px",
    },

    textarea: {
        marginBottom: "15px",
        padding: "10px",
        fontSize: "16px",
        height: "100px",
    },

    button: {
        padding: "12px",
        backgroundColor: "#ff385c",
        color: "white",
        border: "none",
        fontSize: "16px",
        cursor: "pointer",
        borderRadius: "5px",
    },
};

export default AddProperty;