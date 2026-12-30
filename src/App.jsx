import Navbar from './navbar';
import Hero from './hero';
import Catch from './catch';
import ProductCard from './ProductCard';
import ProductGrid from './ProductGridHorizontal';
import CatalogGrid from './ProductGridVertical';
import Estimator from './estimator';
import Cart from './cart';
import ItemCart from './itemcart';
import { products_in_cart } from './products_in_cart';
import {  useState } from "react";
import Footer from './footer';
import {createBrowserRouter } from 'react-router';


function App(){

  const [isCartOpen, setIsCartOpen] = useState(false);
  const[inCart, setCart] = useState([])

  //normal HELPER FUNCTION. setcart is the setter react se baat karne wala function.
  function addToCart(product){
    // Check whether the product is already in the cart.
    console.log("click you claim");
    setCart((prev) => { // Pass the previous cart state to the setter.
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  }

  const router=createBrowserRouter([
    {path:"/",
      element: <Home></Home>
    },{
    }
  ])

  return (
  
    <div>
      <div className="App">
        <Navbar onToggleCart={() => setIsCartOpen(!isCartOpen)} />
           
        {isCartOpen && (
          <Cart
            inCart={inCart}
            onClose={() => {
              setIsCartOpen(false);
            }}
          />
        )}
        <Hero />
        <Catch />
        <ProductGrid onAddToCart={addToCart} />
        <CatalogGrid onAddToCart={addToCart} />
        <Estimator />
        <Footer/>
      
      </div>
    </div>
    
  );
}

export default App;