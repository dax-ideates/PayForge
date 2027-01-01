import { Navigate, useNavigate } from "react-router";
function NotFoundPage() {
const navigate = useNavigate();
  return (
    <main className="pf-notfound-page">
      <div className="pf-notfound-card">
        <div className="pf-notfound-code accent-font">404</div>
        <span className="pf-badge pf-badge-warn">Signal Lost</span>
        <h1 className="accent-font pf-notfound-title">
          This page isn&apos;t on our fleet map
        </h1>
        <p className="pf-notfound-text">
          The URL you entered may have been moved, mistyped, or hasn&apos;t been
          deployed yet. Let&apos;s get you back to pricing your merchant fleet.
        </p>

        <div className="pf-notfound-actions">
          <button
            type="button"
            className="pf-btn-primary"
            onClick={()=>navigate("/")}
          >
            ← Back to Home
          </button>
          <button
            type="button"
            className="pf-btn-secondary onClick={navigate('fleetpage')"
          >
            Explore Hardware Fleet
          </button>
        </div>

        <div className="pf-notfound-links">
          <span>Quick jumps:</span>
          <button
            type="button"
            className="pf-inline-link-btn"
            onClick={()=>navigate('/tco')}
          >
            TCO Estimator
          </button>
          <button
            type="button"
            className="pf-inline-link-btn"
            onClick={()=>navigate('/quote')}
          >
            Quote History
          </button>
          <button
            type="button"
            className="pf-inline-link-btn"
            onClick={()=>navigate('/contact')}
          >
            Contact Sales
          </button>
        </div>
      </div>
    </main>
  );
}

export default NotFoundPage;
