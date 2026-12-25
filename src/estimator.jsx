import { useState } from "react";

function Estimator() {
  const [gmv, setGmv] = useState(1500000);

  return (
    <div className="tco-row">
      {/* Left side: Slider + label */}
      <div className="slider-box">
        <div className="slider-header">
          <span>Monthly GMV per Outlet</span>
          <span>₹{gmv.toLocaleString("en-IN")}</span>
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
      </div>

      <div className="statsh b">Hardware/Rental
        <div className="hardwarefigure">299994/yr</div>
      </div>
      <div className="statsfee b">Est. Processing Fee
        <div className="pfees">0.40% (6000/mo)  </div>
      </div>
      <div className="netcost b">Net Effective Cost
        <div className="netcostfigure">102040/mo (ex-GST)</div>
      </div>
    </div>
  );
}

export default Estimator;
