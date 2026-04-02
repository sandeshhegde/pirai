import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Anchor, Menu, X, ChevronRight } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/marketplace', label: 'Marketplace' },
    { to: '/list', label: 'List Space' },
    { to: '/dashboard', label: 'Dashboard' },
  ];

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <Anchor size={22} strokeWidth={2.5} />
          <span>Pirai</span>
        </Link>

        <div className="navbar-links">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`navbar-link ${loc.pathname === l.to ? 'active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="navbar-cta">
          <Link to="/list" className="btn-primary" style={{ padding: '9px 20px', fontSize: 14 }}>
            List Cargo Space <ChevronRight size={15} />
          </Link>
          <button className="navbar-menu-btn" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="navbar-mobile">
          {links.map(l => (
            <Link key={l.to} to={l.to} className="navbar-mobile-link" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
