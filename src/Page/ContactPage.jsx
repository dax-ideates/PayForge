function ContactPage() {
  return (
    <main className="pf-contact-page">
      <section className="pf-contact-hero">
        <span className="pf-badge">Enterprise &amp; Merchant Support</span>
        <h1 className="accent-font pf-contact-title">
          Talk to the PayForge Fleet Team
        </h1>
        <p className="pf-contact-subtitle">
          Planning a multi-outlet rollout, comparing Buy vs Rent tiers, or need
          GST-split quotes for 25+ stores? Our specialists respond within 2
          business hours.
        </p>
        <div className="pf-contact-metrics">
          <div className="pf-metric-pill">
            <strong>2 hrs</strong> Avg. Quote Response
          </div>
          <div className="pf-metric-pill">
            <strong>28 States</strong> Pan-India Dispatch
          </div>
          <div className="pf-metric-pill">
            <strong>24×7</strong> Hardware Swap Desk
          </div>
        </div>
      </section>

      <section className="pf-contact-grid">
        <div className="pf-contact-cards">
          <div className="pf-info-card">
            <div className="pf-info-icon" aria-hidden="true">📞</div>
            <div>
              <h3>Sales &amp; Bulk Quotes</h3>
              <p className="pf-info-highlight">+91 80 4568 9210</p>
              <p className="pf-info-muted">Toll-free: 1800-103-7290</p>
              <p className="pf-info-muted">Mon–Sat, 9:00 AM – 7:00 PM IST</p>
            </div>
          </div>

          <div className="pf-info-card">
            <div className="pf-info-icon" aria-hidden="true">✉️</div>
            <div>
              <h3>Email Desks</h3>
              <p className="pf-info-highlight">sales@payforge.in</p>
              <p className="pf-info-muted">Support: support@payforge.in</p>
              <p className="pf-info-muted">Billing &amp; GST: billing@payforge.in</p>
            </div>
          </div>

          <div className="pf-info-card">
            <div className="pf-info-icon" aria-hidden="true">📍</div>
            <div>
              <h3>Headquarters — Pune</h3>
              <p className="pf-info-text">
                A-901 The Pros Haven, Wakad, Pune, Maharashtra 411057
              </p>
            </div>
          </div>
        </div>

        <div className="pf-form-card">
          <h2 className="accent-font">Request a Callback or Custom Quote</h2>
          <p className="pf-form-sub">
            Share a few details about your stores and our team will prepare a
            custom hardware &amp; processing-fee sheet.
          </p>

          <form className="pf-form">
            <div className="pf-form-row">
              <div className="pf-field">
                <label htmlFor="pf-name">Full Name</label>
                <input
                  id="pf-name"
                  type="text"
                  placeholder="Daksh Sharma"
                />
              </div>
              <div className="pf-field">
                <label htmlFor="pf-company">Business / Brand Name</label>
                <input
                  id="pf-company"
                  type="text"
                  placeholder="Dax Retail Pvt. Ltd."
                />
              </div>
            </div>

            <div className="pf-form-row">
              <div className="pf-field">
                <label htmlFor="pf-email">Work Email</label>
                <input
                  id="pf-email"
                  type="email"
                  placeholder="dax@freshmart.in"
                />
              </div>
              <div className="pf-field">
                <label htmlFor="pf-phone">Phone Number</label>
                <input
                  id="pf-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="pf-form-row">
              <div className="pf-field">
                <label htmlFor="pf-outlets">Number of Outlets</label>
                <select id="pf-outlets" defaultValue="6-25">
                  <option value="1-5">1 – 5 outlets</option>
                  <option value="6-25">6 – 25 outlets</option>
                  <option value="26-100">26 – 100 outlets</option>
                  <option value="100+">100+ outlets (Enterprise)</option>
                </select>
              </div>
              <div className="pf-field">
                <label htmlFor="pf-topic">Inquiry Type</label>
                <select id="pf-topic" defaultValue="bulk">
                  <option value="bulk">Bulk Hardware Quote</option>
                  <option value="rent">Buy vs Rent Comparison</option>
                  <option value="support">Existing Device Support</option>
                  <option value="partner">Channel Partner Inquiry</option>
                </select>
              </div>
            </div>

            <div className="pf-field">
              <label htmlFor="pf-message">Message</label>
              <textarea
                id="pf-message"
                rows="4"
                placeholder="Tell us the POS/Soundbox mix you're considering and target launch timeline..."
              />
            </div>

            <div className="pf-form-footer">
              <button type="button" className="pf-btn-primary">
                Send Inquiry →
              </button>
              <span className="pf-form-note">
                No spam. Dedicated account manager assigned on reply.
              </span>
            </div>
          </form>
        </div>
      </section>

      <section className="pf-faq-section">
        <h2 className="accent-font pf-section-heading">Common Questions</h2>
        <div className="pf-faq-grid">
          <div className="pf-faq-card">
            <h3>How fast do devices ship across India?</h3>
            <p>
              Standard orders ship in 24–48 hours from Bengaluru or Mumbai.
              Metro deliveries arrive in 2–3 business days with pre-activated
              SIMs.
            </p>
          </div>
          <div className="pf-faq-card">
            <h3>Do you provide GST-compliant invoices?</h3>
            <p>
              Yes — every order includes a split CGST/SGST or IGST tax invoice
              mapped to your registered GSTIN for easy input tax credit.
            </p>
          </div>
          <div className="pf-faq-card">
            <h3>Can we mix Buy and Rent devices in one order?</h3>
            <p>
              Absolutely. High-traffic flagship outlets often buy All-In-One POS
              units while seasonal pop-ups rent Mini POS and Soundboxes.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
