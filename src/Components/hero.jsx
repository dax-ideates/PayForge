import posMachineImg from "../assets/posmachine.webp";
import { Navigate, useNavigate } from "react-router";
function Hero() {
  const navigate = useNavigate();
    return (
      <div className="hero">
        <div className="herotxt">
          <div className="tagline">
            Deploy & Price Your Merchant Payment Fleet
          </div>
          <div className="herotext">
            Compare buy and rent, bulk tier discount, GST Split, and annual TCO
            for multi-outlet Indian merchants.
          </div>
          <div className="herobuttons">
            <button className="explorefleet" onClick={()=>{navigate('/fleetpage')}}>Explore Fleet</button>
            <button className="quotehistory"onClick={()=>{navigate('/quote')}}>Quote History</button>
          </div>
        </div>
        <div className="heroimg">
          <img src={posMachineImg} height={200} width={200} />
        </div>
      </div>
    );
}

export default Hero;