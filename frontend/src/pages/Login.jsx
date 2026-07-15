import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const res = await fetch("http://localhost:8000/api/login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Login failed");
                return;
            }


            // Save login details
            localStorage.setItem("token", data.token);
            localStorage.setItem("username", data.username);
            localStorage.setItem("isLoggedIn", "true");


            // Refresh app so Navbar updates
            window.location.href = "/";


        } catch (err) {
            setError("Something went wrong");
        }
    };


    return (
        <div style={styles.container}>

            <form style={styles.form} onSubmit={handleSubmit}>

                <h2>Login</h2>

                {
                    error && <p style={{color:"red"}}>{error}</p>
                }


                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                    required
                />


                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    required
                />


                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}


const styles = {

    container:{
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        height:"80vh"
    },

    form:{
        width:"350px",
        padding:"30px",
        background:"white",
        borderRadius:"10px",
        boxShadow:"0 0 15px gray",
        display:"flex",
        flexDirection:"column",
        gap:"15px"
    }

};


export default Login;