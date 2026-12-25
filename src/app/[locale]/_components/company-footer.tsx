export function CompanyLinks() {
  return (
    <>
      <div className="section-seven-technologies-marker" aria-label="ODRISC Technologies">
        <span className="section-seven-care-capsule" aria-hidden="true" />
        <span className="section-seven-care-label">ODRISC TECHNOLOGIES</span>
        <span className="section-seven-care-line" aria-hidden="true" />
      </div>
      <div className="section-seven-company-links">
        <h3>
          <span>A new way to experience</span>
          <span>pregnancy care</span>
        </h3>
        <div className="section-seven-company-column">
          <h4>OUR POLICIES</h4>
          <span style={{ fontWeight: 'normal' }}><a alt="Terms of Use" target="_blank" href="https://app.odrisc.com/assets/Policies/terms-of-use-Nov2026.html">Terms of Use</a></span>
          <span><a alt="Privacy Policy" target="_blank" href="https://app.odrisc.com/assets/Policies/privacy-policy-Nov2026.html">Privacy Policy</a></span>
          <span><a alt="Cancellation and Refund" target="_blank" href="https://app.odrisc.com/assets/Policies/cancellation-and-refund-policy-Nov.html">Cancellation and Refund</a></span>
          <span><a alt="Shipping and Delivery Policy" target="_blank" href="https://app.odrisc.com/assets/Policies/shipping-and-delivery-policy-Nov2026.html">Shipping and Delivery Policy</a></span>
        </div>
        <div className="section-seven-company-column">
          <h4>FOLLOW US</h4>
          <a href="https://www.linkedin.com/company/odrisc-technologies/">
            <span>Linkedin</span>
          </a>
          <a href="https://www.instagram.com/odriscapp?stkn=MWFrMnh1Y3gwYngxMw==">
            <span>Instagram</span>
          </a>
        </div>
      </div>
    </>
  );
}

export function CompanyFooter() {
  return (
    <footer className="site-footer">
      <strong>© 2026 ODRISC TECHNOLOGIES</strong>
      <span>
        Learn About Us: <a href="mailto:support@odrisc.com">support@odrisc.com</a>
      </span>
    </footer>
  );
}
