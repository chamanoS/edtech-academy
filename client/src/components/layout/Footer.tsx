
import Crest from '../branding/Crest';

function Footer() {
  return (
    <footer className="footer">

      <a
        className="brand footer-brand"
        href="#home"
      >
        <Crest small />

        <span className="brand-type">
          <strong>Cham​​ano</strong>
          <small>EDTECH ACADEMY</small>
        </span>
      </a>

      <span className="footer-motto">
        Academic learning · Languages · Technology
      </span>

      <span className="footer-copy">
        © 2026 Chamano EdTech Academy.
        Learning with purpose.
      </span>

    </footer>
  );
}

export default Footer;
