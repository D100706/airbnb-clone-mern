function Navbar() {
    return ( <
        div style = {
            {
                backgroundColor: "#ff385c",
                color: "white",
                padding: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
            }
        } >
        <
        h2 > Airbnb Clone < /h2>

        <
        div >
        <
        button style = {
            {
                marginRight: "10px",
                padding: "8px 15px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
            }
        } >
        Login <
        /button>

        <
        button style = {
            {
                padding: "8px 15px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
            }
        } >
        Register <
        /button> < /
        div > <
        /div>
    );
}

export default Navbar;