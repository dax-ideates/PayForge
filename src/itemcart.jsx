function ItemCart({ name, price, img, qty }) {
  return (
    <div className="cart-item">
      <img src={img} alt={name} className="cart-item-img" />
      <div className="cart-item-name">{name}</div>
      <div className="cart-item-info">  
        <div className="cart-item-price">{price}</div>
        <div className="cart-item-qty">x{qty}</div>
      </div>
      </div>
    
  );
}

export default ItemCart;
