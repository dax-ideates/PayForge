import { NavLink } from "react-router";
import logoImg from "../assets/logo.webp";
import cartImg from "../assets/cart.jpg";
import profileImg from "../assets/profileicon.jpg";

const Navbar = ({onToggleCart}) => {
    return (
      <nav className="navbar">
        <div className="logo">
          <img src={logoImg} height={30} width={30} />
          PayForge
        </div>
        <div className="links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/fleetpage">Fleet</NavLink>
          <NavLink to="/tco">TCO Estimator</NavLink>
          <NavLink to="/quote">Quote History</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
        <div className="quote">
         
          <button className="cartbutton" onClick={onToggleCart}>
            <img src={cartImg} height={19} width={19}></img>
          </button>
          <div className="profileicon">
            <img src={profileImg} height={30} width={30} />
          </div>
        </div>
      </nav>
    );
}
 
export default Navbar;