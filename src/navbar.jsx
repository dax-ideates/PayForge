const Navbar = ({onToggleCart}) => {
    return (
      <nav className="navbar">
        <div className="logo">
          <img src="/logo.webp" height={30} width={30} />
          PayForge
        </div>
        <div className="links">
          <a href="/">Home</a>
          <a href="/fleet">Fleet</a>
          <a href="/tco">TCO Estimator</a>
          <a href="/quote">Quote History</a>
          <a href="/contact">Contact</a>
        </div>
        <div className="quote">
          <button className="qbutton">Quote</button>
          <button className="cartbutton" onClick={onToggleCart}><img src='/cart.jpg' height={19} width={19}></img></button>
          <div className="profileicon">
            <img src="/profileicon.jpg" height={30} width={30} />
          </div>
        </div>
      </nav>
    );
}
 
export default Navbar;