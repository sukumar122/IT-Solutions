import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CONFIG } from '../config';
const LINKS = [['/', 'Home'], ['/services', 'Services'], ['/students', 'Students'], ['/business', 'Business'], ['/work', 'Our work'], ['/about', 'About'], ['/contact', 'Contact']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link className="logo" to="/"><i />{CONFIG.brand}</Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="main-nav" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        <nav id="main-nav" className={open ? 'open' : ''} aria-label="Main" onClick={() => setOpen(false)}>
          {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          <Link className="btn nav-cta" to="/quote">Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}
