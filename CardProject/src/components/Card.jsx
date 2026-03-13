import React from "react";
import "./Card.css";

function card({ products }) {
  return (
    <>
      <div className="container">
        {products.map((data) => (
          <div className="card" key={data.id}>
            <img src={data.image} alt="" />
            <h1>{data.name}</h1>
            <p>{data.catagory}</p>
            <h2>{data.price}</h2>
            <button>Add To Card</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default card;
