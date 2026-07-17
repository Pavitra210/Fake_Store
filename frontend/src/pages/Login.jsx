import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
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
        setError(data.error || "Invalid username or password");
        setLoading(false);
        return;
      }


      localStorage.setItem("username", data.username);
      localStorage.setItem("isLoggedIn", "true");


      if (rememberMe) {
        localStorage.setItem("rememberUser", username);
      }


      navigate("/products");


    } catch (err) {

      setError("Unable to connect to server.");

    }


    setLoading(false);
  };



  return (

    <div style={styles.container}>


      <div style={styles.card}>


        <div style={styles.logo}>
          🛒 FakeStore
        </div>


        <h1 style={styles.heading}>
          Welcome Back
        </h1>


        <p style={styles.subtitle}>
          Login to continue shopping
        </p>



        {
          error &&

          <div style={styles.errorBox}>
            {error}
          </div>

        }



        <form onSubmit={handleSubmit}>


          <label style={styles.label}>
            Username
          </label>


          <input

            style={styles.input}

            type="text"

            placeholder="Enter username"

            value={username}

            onChange={(e)=>setUsername(e.target.value)}

            required

          />



          <label style={styles.label}>
            Password
          </label>



          <div style={styles.passwordBox}>


            <input

              style={styles.passwordInput}

              type={
                showPassword
                ? "text"
                : "password"
              }

              placeholder="Enter password"

              value={password}

              onChange={(e)=>setPassword(e.target.value)}

              required

            />



            <button

              type="button"

              style={styles.showButton}

              onClick={() =>
                setShowPassword(!showPassword)
              }

            >

              {
                showPassword
                ? "Hide"
                : "Show"
              }

            </button>


          </div>





          <div style={styles.remember}>


            <input

              type="checkbox"

              checked={rememberMe}

              onChange={(e)=>
                setRememberMe(e.target.checked)
              }

            />


            <span>
              Remember me
            </span>


          </div>





          <button

            type="submit"

            style={styles.loginButton}

          >

            {
              loading
              ? "Logging in..."
              : "Login"
            }

          </button>



        </form>





        <p style={styles.registerText}>

          Don't have an account?

          {" "}

          <Link

            to="/register"

            style={styles.link}

          >
            Register
          </Link>


        </p>



      </div>


    </div>

  );

}




const styles = {


  container:{


    minHeight:"100vh",

    display:"flex",

    justifyContent:"center",

    alignItems:"center",

    background:
    "linear-gradient(135deg,#667eea,#764ba2)",

    padding:"20px",

    fontFamily:"Arial"

  },



  card:{


    width:"380px",

    padding:"40px",

    borderRadius:"20px",

    background:
    "rgba(255,255,255,0.15)",

    backdropFilter:"blur(15px)",

    boxShadow:
    "0 20px 40px rgba(0,0,0,0.3)",

    border:
    "1px solid rgba(255,255,255,0.3)",

    color:"white"


  },



  logo:{


    textAlign:"center",

    fontSize:"34px",

    fontWeight:"bold",

    marginBottom:"20px"


  },



  heading:{


    textAlign:"center",

    fontSize:"28px",

    margin:"10px 0"


  },



  subtitle:{


    textAlign:"center",

    color:"#eee",

    marginBottom:"30px"


  },



  label:{


    display:"block",

    marginBottom:"8px",

    fontWeight:"600"


  },



  input:{


    width:"100%",

    padding:"14px",

    borderRadius:"10px",

    border:"none",

    outline:"none",

    marginBottom:"20px",

    fontSize:"15px"


  },



  passwordBox:{


    display:"flex",

    marginBottom:"15px"


  },



  passwordInput:{


    flex:1,

    padding:"14px",

    border:"none",

    outline:"none",

    borderRadius:"10px 0 0 10px",

    fontSize:"15px"


  },



  showButton:{


    border:"none",

    background:"#333",

    color:"white",

    padding:"0 18px",

    borderRadius:"0 10px 10px 0",

    cursor:"pointer"


  },



  remember:{


    display:"flex",

    gap:"8px",

    alignItems:"center",

    marginBottom:"20px"


  },



  loginButton:{


    width:"100%",

    padding:"14px",

    border:"none",

    borderRadius:"12px",

    background:"#ff6b6b",

    color:"white",

    fontSize:"17px",

    fontWeight:"bold",

    cursor:"pointer"


  },



  errorBox:{


    background:"#ff4d4d",

    padding:"12px",

    borderRadius:"10px",

    textAlign:"center",

    marginBottom:"20px"


  },



  registerText:{


    textAlign:"center",

    marginTop:"25px",

    color:"#ddd"


  },



  link:{


    color:"#ffd700",

    fontWeight:"bold",

    textDecoration:"none"


  }


};



export default Login;