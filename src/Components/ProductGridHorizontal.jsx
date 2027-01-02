import { useRef } from "react";
import ProductCard from "./ProductCard";
import {productshorizontal} from "../Data/products";

function ProductGrid({onAddToCart}) {
  const rowRef = useRef(null);

  const slideRight = () => {
    rowRef.current.scrollBy({ left: 320, behavior: "smooth" });
  };

  return (
    <div className="grid-wrapper">
      <div className="titletext">Smart POS + Soundbox</div>
      <div className="product-grid" ref={rowRef}>
        {productshorizontal.map((item) => (
          <ProductCard
            key={item.id}
            name={item.name}
            price={item.price}
            desc={item.desc}
            img={item.img}
            imgWidth={item.imgWidth}
            onAdd={()=>{onAddToCart(item)
            }}
          />
        ))}
      </div>

      <button
        className="scroll-btn"
        onClick={slideRight}
        aria-label="Scroll right"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}

export default ProductGrid;
