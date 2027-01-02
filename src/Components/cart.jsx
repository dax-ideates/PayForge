import ItemCart from "./itemcart";
import { useNavigate } from "react-router";

function Cart({ onClose, inCart=[]}) {
  const navigate = useNavigate();
  const previewItems =inCart.slice(0, 2);
  let extraCount = inCart.length - 2;
  return (
    <div className="cart">
      <button className="closecart" onClick={onClose}>
        ✕
      </button>

      <div className="cart-title"> MY CART </div>
      <div className="items">
        {previewItems.map((item) => (
          <ItemCart
            key={item.id}
            name={item.name}
            price={item.price}
            img={item.img}
            qty={item.qty}
          />
        ))}
      </div>
      {extraCount > 0 && (
        <div className="more-items">+{extraCount} more item(s) in cart</div>
      )}

      <button
        className="view-cart-btn"
        onClick={() => {
          navigate("/billing");
          onClose();
        }}
      >
        View all &amp; proceed to billing →
      </button>
    </div>
  );
}

export default Cart;
