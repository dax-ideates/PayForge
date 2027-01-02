import { productshorizontal } from "../Data/products";
import { productsvertical } from "../Data/productsv";
import { useNavigate } from "react-router";
import { useOutletContext } from "react-router";
function formatPrice(price) {
  if (typeof price === "number") {
    return `₹${price.toLocaleString("en-IN")}`;
  }
  if (/^\d+$/.test(price)) {
    return `₹${Number(price).toLocaleString("en-IN")}`;
  }
  return price;
}

function FleetPage() {
  const allProducts = [...productshorizontal, ...productsvertical];
  const navigate=useNavigate();
  const { addToCart } = useOutletContext(); //ye destructuring hai context object ki.
  return (
    <main className="pf-fleet-page">
      <section className="pf-fleet-hero">
        <div>
          <h1 className="accent-font pf-fleet-title">
            The Complete PayForge Payment Fleet
          </h1>
          <p className="pf-fleet-subtitle">
            From pocket Mini POS readers to solar 4G Soundboxes and
            self-ordering kiosks — standardized hardware engineered for peak
            Indian retail traffic.
          </p>
        </div>
        <div className="pf-fleet-hero-actions">
          <button type="button" className="pf-fleet-download-btn">
            Download Spec Sheet
          </button>
          <button type="button" className="pf-btn-secondary" onClick={()=>{navigate('/contact')}}>
            Request Bulk Quote
          </button>
        </div>
      </section>

      <section className="pf-fleet-highlights">
        <div className="pf-highlight-item">
          <strong>4G + Dual-Band Wi-Fi</strong>
          <span>Auto-fallback keeps checkout live</span>
        </div>
        <div className="pf-highlight-item">
          <strong>18-Month Warranty</strong>
          <span>Express doorstep unit swap</span>
        </div>
        <div className="pf-highlight-item">
          <strong>Up to 18% Off</strong>
          <span>Volume pricing from 10+ devices</span>
        </div>
        <div className="pf-highlight-item">
          <strong>Zero Lock-In</strong>
          <span>Switch Buy vs Rent per outlet</span>
        </div>
      </section>

      <section className="pf-fleet-toolbar">

        <div className="pf-fleet-sort">
          <label htmlFor="pf-sort">Sort by</label>
          <select id="pf-sort" defaultValue="popular">
            <option value="popular">Most Popular</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </section>

      <section className="pf-fleet-grid">
        {allProducts.map((item) => (
          <article className="pf-fleet-card" key={item.id}>
            <div className="pf-fleet-img-wrap">
              <img src={item.img} alt={item.name} />
              <span className="pf-stock-tag">In Stock</span>
            </div>
            <div className="pf-fleet-card-body">
              <h2 className="pf-fleet-card-title">{item.name}</h2>
              <p className="pf-fleet-card-desc">{item.desc}</p>
              <div className="pf-fleet-price-row">
                <div>
                  <span className="pf-fleet-price">
                    {formatPrice(item.price)}
                  </span>
                  <span className="pf-fleet-tax-note">ex-GST</span>
                </div>
                <span className="pf-bulk-tag">Bulk tier ready</span>
              </div>
              <div className="pf-fleet-card-actions">
                <button type="button" className="pf-btn-primary pf-btn-sm" onClick={()=>{addToCart(item)}}>
                  Add to Cart
                </button>
                
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="pf-fleet-cta-banner">
        <div>
          <h2 className="accent-font">Deploying to 25+ outlets?</h2>
          <p>
            Unlock custom MDR rates, dedicated onboarding engineers, and white-label
            Soundbox voice packs.
          </p>
        </div>
        <button type="button" className="pf-btn-primary" onClick={()=>{navigate('/contact')}}>
          Talk to Enterprise Sales →
        </button>
      </section>
    </main>
  );
}

export default FleetPage;
