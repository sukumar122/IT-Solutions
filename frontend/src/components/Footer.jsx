import { Link } from 'react-router-dom';
import { CONFIG, waLink } from '../config';
export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="footer-grid">
        <div><b>{CONFIG.brand}</b><p>Websites, software and AI for students, shops, startups and professionals.</p></div>
        <div><b>Services</b><Link to="/services">All services</Link><Link to="/students">Student guidance</Link><Link to="/business">For businesses</Link><Link to="/services/software">Software</Link><Link to="/services/ai">AI and automation</Link><Link to="/services/cloud">Cloud and DevOps</Link></div>
        <div><b>Contact</b><a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a><a href={waLink('Hello, I visited your website.')} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
        <div><b>Legal</b><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms and conditions</Link></div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {CONFIG.brand}. All rights reserved.</p>
    </div></footer>
  );
}
