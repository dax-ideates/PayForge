import Navbar from './navbar';
import Hero from './hero';
import Catch from './catch';
import ProductCard from './ProductCard';
import ProductGrid from './ProductGridHorizontal';
import CatalogGrid from './ProductGridVertical';
import Estimator from './estimator';

function App(){
    
    return(
       <div className="App">
        <Navbar></Navbar>
        <Hero />
        <Catch />
        <ProductGrid />
        <CatalogGrid />
        <Estimator />
       </div>
    )
}

export default App;