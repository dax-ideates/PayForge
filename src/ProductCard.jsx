import { useState } from "react";

function ProductCard({ name, price, desc, img, imgWidth,onAdd }) {

  
  return (
    <div className="card">
      <img
        src={img}
        height={210}
        style={{
          width: imgWidth || "100%",
        }}
      ></img>
      <div className="productname">{name}</div>
      <div className="productdesc">{desc}</div>
      <div className="price">{price} Only</div>
      <div className="buynow">
        <button className="buynowbutton" onClick={onAdd}>Buy Now!</button>
      </div>
    </div>
  );
}

export default ProductCard;