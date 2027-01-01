function formatPrice(price) {
  if (typeof price === "number") return `₹${price.toLocaleString("en-IN")}`;
  if (/^\d+$/.test(price)) return `₹${Number(price).toLocaleString("en-IN")}`;
  return price;
}

function ItemCart({ name, price, img, qty }) {
  return (
    <div className="cart-item">
      <img src={img} alt={name} className="cart-item-img" />
      <div className="cart-item-name">{name}</div>
      <div className="cart-item-info">  
        <div className="cart-item-price">{formatPrice(price)}</div>
        <div className="cart-item-qty">x{qty}</div>
      </div>
      </div>
    
  );
}

export default ItemCart;
