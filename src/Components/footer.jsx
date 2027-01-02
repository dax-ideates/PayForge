import logoImg from "../assets/logo.webp";
import { Navigate, useNavigate } from "react-router";
function Footer() {
const navigate = useNavigate();
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src={logoImg} alt="PayForge logo" height={34} width={34} />
            <span className="accent-font">PayForge</span>
          </div>
          <p className="footer-tagline">
            Deploy, price, and scale payment hardware across multi-outlet Indian
            businesses with transparent GST billing and TCO clarity.
          </p>
          <div className="footer-cta-row">
            <button type="button" className="footer-btn-primary">
              Request Bulk Quote
            </button>
            <button type="button" className="footer-btn-secondary" onClick={()=>{navigate('/contact');}}>
              Contact Sales
            </button>
          </div>
        </div>

        <div className="footer-links-grid">
     

          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <button type="button" className="footer-link-btn">
              About PayForge
            </button>
            <button type="button" className="footer-link-btn">
              Partner Program
            </button>
            <button type="button" className="footer-link-btn">
              Support Center
            </button>
            <button type="button" className="footer-link-btn">
              Careers
            </button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span className="footer-copy">
          © 2026 PayForge Technologies. Built for Indian merchants.
        </span>
        <div className="footer-legal">
          <button type="button" className="footer-legal-btn">
            Privacy Policy
          </button>
          <button type="button" className="footer-legal-btn">
            Terms of Use
          </button>
          <button type="button" className="footer-legal-btn">
            Security
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
