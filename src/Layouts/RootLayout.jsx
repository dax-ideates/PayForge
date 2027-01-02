import { useState } from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/navbar";
import Cart from "../Components/cart";
import Footer from "../Components/footer";

function RootLayout() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inCart, setCart] = useState([]);

  function addToCart(product) {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  return (
    <div className="App">
      <Navbar onToggleCart={() => setIsCartOpen(!isCartOpen)} />

      {isCartOpen && (
        <Cart inCart={inCart} onClose={() => setIsCartOpen(false)} />
      )}

      {/* Whichever page matches the URL renders RIGHT HERE */}
      <Outlet context={{ addToCart, inCart, setCart }} />

      <Footer />
    </div>
  );
}

export default RootLayout;
