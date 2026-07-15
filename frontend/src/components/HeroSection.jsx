import React from "react";
import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section style={styles.hero}>
      <div style={styles.overlay}>

        <h1 style={styles.heading}>
          Welcome to FakeStore
        </h1>

        <p style={styles.para}>
          Shop the Best Products at Affordable Prices
        </p>

        <Link to="/products" style={styles.button}>
          Shop Now
        </Link>

      </div>
    </section>
  );
}


const styles = {

  hero: {
    backgroundImage:
      "linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.45)), url('https://img.magnific.com/free-photo/shop-clothing-clothes-shop-hanger-modern-shop-boutique_1150-8886.jpg')",

    width: "100%",
    height: "90vh",

    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",

    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    fontFamily: "'Poppins', sans-serif",
  },


  overlay: {

    textAlign: "center",

    display: "flex",

    flexDirection: "column",

    justifyContent: "center",

    alignItems: "center",

  },


  heading: {

    color: "#fff",

    fontSize: "2.8rem",

    fontWeight: "700",

    marginBottom: "15px",

    letterSpacing: "1px",

  },


  para: {

    color: "#f3f4f6",

    fontSize: "1.2rem",

    fontWeight: "400",

    marginBottom: "25px",

  },


  button: {

    background: "#F59E0B",

    color: "#fff",

    textDecoration: "none",

    padding: "12px 30px",

    borderRadius: "8px",

    fontSize: "17px",

    fontWeight: "600",

  },

};


export default HeroSection;