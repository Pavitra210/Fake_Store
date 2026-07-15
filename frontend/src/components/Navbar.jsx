import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";


const Navbar = () => {

    const navigate = useNavigate();


    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("token") !== null
    );


    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("isLoggedIn");


        setIsLoggedIn(false);

        navigate("/login");

    };


    return (

        <>

        <style>

        {`

        *{
            margin:0;
            padding:0;
            box-sizing:border-box;
            font-family:Arial;
        }


        body{
            padding-top:80px;
            background:#f5f5f5;
        }

        .navbar{

    display:flex;
    justify-content:space-between;
    align-items:center;

    padding:18px 70px;

    background:linear-gradient(
        90deg,
        #111827,
        #7C3AED
    );

    position:fixed;
    top:0;
    left:0;

    width:100%;
    z-index:1000;
}

        .logo{

            color:#FACC15;

            font-size:36px;

            font-weight:bold;

        }



        .nav-links{

            display:flex;

            gap:35px;

            list-style:none;

            align-items:center;

        }



        .nav-links a{

            color:white;

            text-decoration:none;

            font-size:18px;

            font-weight:bold;

        }



        .nav-links a:hover{

            color:#38BDF8;

        }



        .logout-btn{

            background:#EF4444;

            color:white;

            border:none;

            padding:10px 20px;

            border-radius:6px;

            cursor:pointer;

            font-size:16px;

        }



        .logout-btn:hover{

            background:#DC2626;

        }

        `}

        </style>



        <nav className="navbar">


            <h2 className="logo">
                FakeStore
            </h2>



            <ul className="nav-links">


                <li>
                    <Link to="/">
                        Home
                    </Link>
                </li>



                <li>
                    <Link to="/products">
                        Products
                    </Link>
                </li>



                <li>

                {
                    isLoggedIn ?

                    (

                    <button 
                    className="logout-btn"
                    onClick={handleLogout}
                    >

                        Logout

                    </button>

                    )

                    :

                    (

                    <Link to="/login">
                        Login
                    </Link>

                    )

                }


                </li>



            </ul>


        </nav>


        </>

    );

};


export default Navbar;