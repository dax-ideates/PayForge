import { useOutletContext } from "react-router";
import Hero from "../Components/hero";
import Catch from "../Components/catch";
import ProductGrid from "../Components/ProductGridHorizontal";
import CatalogGrid from "../Components/ProductGridVertical";
import Estimator from "../Components/estimator";

function HomePage() {
  // Grabs addToCart from RootLayout's <Outlet context={{ addToCart }} />
  const { addToCart } = useOutletContext();

  return (
    <>
      <Hero />
      <Catch />
      <ProductGrid onAddToCart={addToCart} />
      <CatalogGrid onAddToCart={addToCart} />
      <Estimator />
    </>
  );
}

export default HomePage;
