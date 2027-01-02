import { useOutletContext } from "react-router";

function getNumericPrice(price) {
  if (typeof price === "number") return price;
  const cleaned = Number(String(price).replace(/[^0-9.]/g, ""));
  return Number.isNaN(cleaned) ? 0 : cleaned;
}

function BillingPage() {
  const { inCart = [], setCart, inQuote=[], addToQuote } = useOutletContext();

  let subtotal = 0;
  let unitz = 0;
  inCart.forEach((element) => {
    const unitPrice = getNumericPrice(element.price);
    unitz += element.qty;
    subtotal += unitPrice * element.qty;
  });

  const discount = Math.round(subtotal * 0.05);
  const taxable = subtotal - discount;
  const cgst = Math.round(taxable * 0.09);
  const sgst = Math.round(taxable * 0.09);
  const total = taxable + cgst + sgst;

  function updateQty(id, delta) {
    setCart((prev) =>
      prev
        .map((element) =>
          element.id === id ? { ...element, qty: element.qty + delta } : element
        )
        .filter((element) => element.qty > 0)
    );
  }

  return (
    <main className="pf-billing-page">
      <section className="pf-billing-header">
        <div>
          <span className="pf-badge pf-billing-badge">
            Step 2 of 2 · GST Checkout
          </span>
          <h1 className="pf-billing-title">Order Summary &amp; Billing</h1>
          <p className="pf-billing-subtitle">
            Review your hardware allocation, enter GSTIN billing details, and
            generate your tax invoice.
          </p>
        </div>
        <div className="pf-stepper" aria-label="Checkout progress">
          <div className="pf-step pf-step-done">1. Cart</div>
          <span className="pf-step-line" />
          <div className="pf-step pf-step-active">2. Billing &amp; GST</div>
          <span className="pf-step-line" />
          <div className="pf-step">3. Confirmation</div>
        </div>
      </section>

      <div className="pf-billing-layout">
        <div className="pf-billing-main">
          <section className="pf-panel">
            <div className="pf-panel-head">
              <h2>Selected Devices</h2>
              <span className="pf-panel-meta">
                {inCart.length} SKUs · {unitz} units total
              </span>
            </div>

            <div className="pf-order-list">
              {inCart.length === 0 ? (
                <p style={{ color: "#6b7280", margin: "8px 0" }}>
                  Your cart is empty. Add devices from Home or Fleet to continue.
                </p>
              ) : (
                inCart.map((item) => {
                  const unitPrice = getNumericPrice(item.price);
                  return (
                    <div className="pf-order-item" key={item.id}>
                      <img
                        src={item.img}
                        alt={item.name}
                        className="pf-order-thumb"
                      />
                      <div className="pf-order-details">
                        <h3>{item.name}</h3>
                        <span className="pf-order-sku">ID: #{item.id}</span>
                      </div>
                      <div className="pf-order-qty">
                        <button
                          type="button"
                          className="pf-qty-btn"
                          onClick={() => updateQty(item.id, -1)}
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          className="pf-qty-btn"
                          onClick={() => updateQty(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                      <div className="pf-order-price">
                        <strong>
                          ₹{(unitPrice * item.qty).toLocaleString("en-IN")}
                        </strong>
                        <span>₹{unitPrice.toLocaleString("en-IN")} each</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          <section className="pf-panel">
            <div className="pf-panel-head">
              <h2>Payment Method</h2>
              <span className="pf-panel-meta">256-bit SSL encrypted</span>
            </div>

            <div className="pf-pay-options">
              <label className="pf-pay-option">
                <input type="radio" name="paymethod" defaultChecked />
                <div>
                  <strong>UPI / QR (Instant)</strong>
                  <span>Pay via GPay, PhonePe, Paytm or any UPI app</span>
                </div>
              </label>

              <label className="pf-pay-option">
                <input type="radio" name="paymethod" />
                <div>
                  <strong>Corporate Credit / Debit Card</strong>
                  <span>Visa, Mastercard, RuPay commercial cards</span>
                </div>
              </label>

              <label className="pf-pay-option">
                <input type="radio" name="paymethod" />
                <div>
                  <strong>NEFT / RTGS Bank Transfer</strong>
                  <span>Ideal for bulk orders above ₹50,000</span>
                </div>
              </label>

              <label className="pf-pay-option">
                <input type="radio" name="paymethod" />
                <div>
                  <strong>NetBanking</strong>
                  <span>HDFC, ICICI, SBI, Axis &amp; 40+ Indian banks</span>
                </div>
              </label>
            </div>
          </section>
        </div>

        <aside className="pf-summary-card">
          <h2>Price Breakdown</h2>

          <div className="pf-promo-row">
            <input type="text" placeholder="Promo / Quote ID" />
            <button type="button" className="pf-btn-secondary pf-btn-sm">
              Apply
            </button>
          </div>

          <div className="pf-breakdown-list">
            <div className="pf-breakdown-row">
              <span>Hardware Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="pf-breakdown-row pf-discount-row">
              <span>Fleet Tier Discount (5%)</span>
              <span>−₹{discount.toLocaleString("en-IN")}</span>
            </div>
            <div className="pf-breakdown-row">
              <span>Delivery (Pan-India)</span>
              <span className="pf-free-tag">FREE</span>
            </div>
            <div className="pf-breakdown-divider" />
            <div className="pf-breakdown-row">
              <span>Taxable Value</span>
              <span>₹{taxable.toLocaleString("en-IN")}</span>
            </div>
            <div className="pf-breakdown-row">
              <span>CGST (9%)</span>
              <span>₹{cgst.toLocaleString("en-IN")}</span>
            </div>
            <div className="pf-breakdown-row">
              <span>SGST (9%)</span>
              <span>₹{sgst.toLocaleString("en-IN")}</span>
            </div>
            <div className="pf-breakdown-divider" />
            <div className="pf-breakdown-total">
              <span>Total Payable</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <button type="button" className="pf-billing-confirm-btn pf-btn-full">
            Confirm Order &amp; Generate Invoice →
          </button>
          <button type="button" className="pf-btn-ghost pf-btn-full" onClick={()=>{addToQuote(inCart)}}>
            Save as Draft Quote
          </button>

          <div className="pf-trust-strip">
            <span>✓ GST Input Credit Ready</span>
            <span>✓ 18-Month Hardware Warranty</span>
            <span>✓ Dispatches in 24–48 hrs</span>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default BillingPage;
