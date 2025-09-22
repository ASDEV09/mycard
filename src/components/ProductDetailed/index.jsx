import React from "react";
import { useParams } from "react-router-dom";
import productData from "../data.js";
import './index.css'
function ProductDetailed() {
    const { id } = useParams();
    const product = productData[id];

    if (!product) {
        return <h2>Product not found</h2>;
    }

    return (
        <div className="container text-center mt-5">
            <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner">
                    {product.slideimg.map((image, index) => (
                        <div key={index} className={`carousel-item ${index === 0 ? "active" : ""}`}>
                            <img src={"../" + image} className="d-block" />
                        </div>
                    ))}
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                    <span className="carousel-control-next-icon " aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
            <h1>{product.title}</h1>
            <p>{product.desc}</p>
            <h4>Price: {product.price}</h4>
        </div>
    );
}

export default ProductDetailed;
