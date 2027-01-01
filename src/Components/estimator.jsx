import { useState } from "react";

function Estimator() {
  const [gmv, setGmv] = useState(1500000);
  const [modeOfPurchase, setmodeOfPurchase] = useState("Rental");

  // Realistic per-outlet figures (INR)
  const monthlyRental = 799; // POS + Soundbox bundle rental/mo
  const buyPrice = 12499; // Outright hardware kit (POS + Soundbox + setup)
  const lifespanMonths = 36; // 3-year hardware life for amortized cost
  const processingRate = 0.004; // 0.40% blended MDR (cards + wallets + UPI)

  const processingFee = Math.round(gmv * processingRate);
  const monthlyHardwareCost =
    modeOfPurchase === "Rental"
      ? monthlyRental
      : Math.round(buyPrice / lifespanMonths);
  const netCost = monthlyHardwareCost + processingFee;

  return (
    <section className="tco-row">
      {/* Left side: Slider + label */}
      <div className="slider-box">
        <div className="slider-header">
          <span className="tco-label">Monthly GMV per Outlet</span>
          <span className="tco-gmv-value">₹{gmv.toLocaleString("en-IN")}</span>
        </div>

        <input
          type="range"
          min={100000}
          max={5000000}
          step={100000}
          value={gmv}
          onChange={(e) => setGmv(Number(e.target.value))}
          className="gmv-slider"
        />
        <div className="slider-range-labels">
          <span>₹1L</span>
          <span>₹50L</span>
        </div>
      </div>

      <div className="statsh b">
        <div className="toggle-row">
          <button
            type="button"
            className={`buyonce ${modeOfPurchase === "Buy" ? "is-selected" : ""}`}
            onClick={() => setmodeOfPurchase("Buy")}
          >
            Buy
          </button>
          <button
            type="button"
            className={`rental ${modeOfPurchase === "Rental" ? "is-selected" : ""}`}
            onClick={() => setmodeOfPurchase("Rental")}
          >
            Rental
          </button>
        </div>
        <div className="hardwarefigure">
          {modeOfPurchase === "Rental"
            ? `₹${monthlyRental.toLocaleString("en-IN")}/mo`
            : `₹${buyPrice.toLocaleString("en-IN")} (₹${monthlyHardwareCost}/mo)`}
        </div>
      </div>

      <div className="statsfee b">
        <span className="tco-label">Est. Processing Fee</span>
        <div className="pfees">
          0.40% (₹{processingFee.toLocaleString("en-IN")}/mo)
        </div>
      </div>

      <div className="netcost b">
        <span className="tco-label">Net Effective Cost</span>
        <div className="netcostfigure">
          ₹{netCost.toLocaleString("en-IN")}/mo{" "}
          <span className="tco-tax">ex-GST</span>
        </div>
      </div>
    </section>
    );
}

export default Estimator;
