
function PrivacyPolicy() {
    return (
      <div className="ppscreen">
        <div className="pph">Privacy Policy & ToS</div>
        <div className="pptext">
          PayForge ("we," "our," or "us") respects your privacy and explains how
          we handle information when you visit payforge.com or use our service.
          <br></br>
          <br></br>
          <b>1. Information We Collect</b>
          <ul>
            <li>
              {" "}
              Information you give us: Name, email address, account details,
              support messages, or payment details (typically processed by a
              third-party payment processor rather than stored directly by us).
            </li>
            <li>
              {" "}
              Information collected automatically: IP address, browser/device
              type, pages viewed, referral URLs, and approximate location via
              logs or cookies.
            </li>{" "}
            <br />
          </ul>
          <b>2. How We Use Information</b>
          <ul>
            <li> Provide, operate, and maintain the service.</li>
            <li>
              {" "}
              Respond to inquiries, support requests, and security alerts.
            </li>
            <li> Measure performance, fix bugs, and improve features.</li>
            <li>
              {" "}
              Send updates or marketing messages only where permitted, with
            </li>
            an unsubscribe option. <br />
          </ul>
          <b>3. Cookies & Analytics</b>
          <br></br>
          We use essential cookies for core functionality and, if enabled,
          analytics tools (such as Google Analytics) to understand traffic
          patterns. You can manage or block cookies in your browser settings.
          <br />
          <br />
          <b>4. Sharing Information We do not sell personal information:</b> We
          may share limited data with:
          <ul>
            <li>
              {" "}
              Service providers (hosting, analytics, payments, email delivery)
              bound by confidentiality obligations.
            </li>
            <li>
              {" "}
              Legal & safety authorities if required by law or to protect rights
              and prevent fraud.
            </li>
            <li>
              {" "}
              Business transfers (such as a merger or acquisition), with notice
              where required.
            </li>
          </ul>
          <br /> <b>5. Data Retention & Security:</b> We keep personal data only
          as long as needed for the purposes above or legal compliance, and use
          reasonable technical and organizational safeguards. No system is 100%
          immune to breaches.
          <br />
          <br /> <b>6. Your Rights & Choices:</b> Depending on where you live,
          you may have rights to access, correct, export, or delete your data,
          object to certain processing, or withdraw consent. If you operate in
          or serve users in India, you may also need disclosures aligned with
          applicable Indian data protection rules and grievance-officer contact
          details (and similarly GDPR/UK/US state addenda if you serve those
          regions).
          <br />
          <br /><b> 7. Children's Privacy:</b> Our service is not intended for children
          under [13 / applicable age], and we do not knowingly collect personal
          data from them without required consent.
        </div>
      </div>
    );
}

export default PrivacyPolicy;