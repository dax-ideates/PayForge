import ProductCard from "./ProductCard";
import { productsvertical } from "./productsv";

function CatalogGrid() {
  return (
    <div className="grid-wrapper">
      <div className="titletext">All The Accessories You Could Ever Need.</div>
      <div className="amazon-grid">
        {productsvertical.map((item) => (
          <ProductCard
            key={item.id}
            name={item.name}
            price={item.price}
            desc={item.desc}
            img={item.img}
          />
        ))}
      </div>
    </div>
  );
}

export default CatalogGrid;
