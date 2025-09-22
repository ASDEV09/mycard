import React from "react";

import { Link } from "react-router-dom";
import productData from "../data.js";

function Card() {
  return (
    <>
      <div className="container text-center">
        <div className="row">
          {productData.map((product, myindex) => (
            <div key={myindex} className="col">
              <div className="card">
                <img src={product.img} className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="card-text">{product.desc}</p>
                  <p className="card-text">{product.price}</p>
                  <Link to={"/mycard/product/"+myindex} className="btn btn-primary">
                    View details
                  </Link>                
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Card;
