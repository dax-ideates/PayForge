import { useRef, useState } from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/navbar";
import Cart from "../Components/cart";
import Footer from "../Components/footer";
import Toast from "../Components/Toast";

function RootLayout() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inCart, setCart] = useState([]);
  const [inQuote, setQuote] = useState([]);
  const [isToast, setToast] = useState(null);
  const timerRef = useRef(null);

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
    setToast("Successfully added to Cart!");
    clearTimeout(timerRef.current); // cancels old timer on rapid clicks
    timerRef.current = setTimeout(() => {
    setToast(null); // hides the toast after 3s
      }, 3000);
  }

  function addToQuote(cartItems){ //cartitems is a array (its basically incart i think)
    let total=0;
    
    cartItems.forEach((element) => {
      const unitPrice =
        typeof element.price === "number"
          ? element.price
          : Number(String(element.price).replace(/[^0-9.]/g, "")) || 0;
      total += unitPrice * element.qty;
    });
    if(cartItems.length!==0){
    setQuote((prev)=>{ //to fir prev is also array of objs. its prev_quote only.
      //then i want to modify it such that we are appending to array of OBJECTS, which have properties like key id date and THEN our prev
          
      const newQuote = {
      id: `Q-${Date.now().toString().slice(-4)}`, //makes a UID random ahh google thingy
      date: new Date().toLocaleDateString("en-IN"),
      items: [...cartItems], 
      total: total,
    };
  return [...prev, newQuote];
  });}
  if(cartItems.length!==0){
    setToast("Quote recorded successfully! Visit the Quote page to view.")
      clearTimeout(timerRef.current); // cancels old timer on rapid clicks
      timerRef.current = setTimeout(() => {
        setToast(null); // hides the toast after 3s
      }, 3000);  
}
  else{
    setToast("Nothing on your cart to quote!");
    clearTimeout(timerRef.current); // cancels old timer on rapid clicks
    timerRef.current = setTimeout(() => {
      setToast(null); // hides the toast after 3s
    }, 3000);
  }
}
    

  

  return (
    <div className="App">
      <Navbar onToggleCart={() => setIsCartOpen(!isCartOpen)} />

      {isCartOpen && (
        <Cart inCart={inCart} onClose={() => setIsCartOpen(false)} />
      )}
      {isToast && (<Toast message={isToast}/>)}
      {/* Whichever page matches the URL renders RIGHT HERE */}
      <Outlet context={{ addToCart, inCart, setCart, inQuote, addToQuote }} />

      <Footer />
    </div>
  );
}

export default RootLayout;
