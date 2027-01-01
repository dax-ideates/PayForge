import { useNavigate } from "react-router";
import { Link } from "react-router";

function Catch(){

  const navigate= useNavigate();
    return (
      <div className="catchtext">
        <div className="catchphrase">PayForge POS</div>
        <div className="attract accent-font">
          In-Store swipe machines. Rethink Experience.
          <br /> Reimagine Scale.
        </div>
        <div className="contactbutton">
          <button
            className="contactsales"
            onClick={() => {
              navigate("contact");
            }}
          >
            Contact Sales
          </button>
        </div>
        <div className="agree">
          By continuing you agree to our{" "}
          <Link to="/privacypolicy"> privacy policy</Link> and
          <Link to="/privacypolicy">terms of use</Link>
        </div>
      </div>
    );

}

export default Catch