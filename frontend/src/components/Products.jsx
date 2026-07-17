import React, { useEffect, useState } from "react";

function Products() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Only admin can see delete button
    const isAdmin = false;


    useEffect(() => {

        fetch("http://localhost:8000/api/products/")
            .then((res) => res.json())
            .then((data) => {

                setProducts(data);
                setLoading(false);

            })
            .catch((error) => {

                console.log(error);
                setLoading(false);

            });

    }, []);



    const deleteProduct = async (id) => {

        try {

            await fetch(
                `http://localhost:8000/api/products/${id}/`,
                {
                    method: "DELETE",
                }
            );


            setProducts(
                products.filter(
                    (product) => product.id !== id
                )
            );


        } catch (error) {

            console.log("Delete error:", error);

        }

    };



    if (loading) {

        return (

            <h3 style={{textAlign:"center"}}>
                Loading products...
            </h3>

        );

    }



    return (

        <div style={styles.container}>


            {products.map((product)=>(


                <div 
                    key={product.id}
                    style={styles.card}
                >


                    <img

                        src={product.image}

                        alt={product.title}

                        style={styles.image}

                    />


                    <h4>
                        {product.title.slice(0,40)}...
                    </h4>


                    <p>
                        ${product.price}
                    </p>



                    {
                        isAdmin && (

                            <button

                                style={styles.deleteButton}

                                onClick={() =>
                                    deleteProduct(product.id)
                                }

                            >

                                Delete

                            </button>

                        )
                    }



                </div>


            ))}


        </div>

    );

}



const styles = {


    container: {

        display:"grid",

        gridTemplateColumns:
        "repeat(auto-fit,minmax(220px,1fr))",

        gap:"20px",

        padding:"20px"

    },


    card: {

        border:"1px solid #846d6d",

        borderRadius:"8px",

        padding:"15px",

        textAlign:"center"

    },


    image: {

        width:"100%",

        height:"180px",

        objectFit:"contain",

        marginBottom:"10px"

    },


    deleteButton: {

        background:"red",

        color:"white",

        border:"none",

        padding:"10px 20px",

        borderRadius:"8px",

        cursor:"pointer"

    }


};



export default Products;