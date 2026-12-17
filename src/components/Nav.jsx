import { NavLink, useLocation } from 'react-router-dom'
import './Nav.css'

export default function Nav() {
  const { pathname } = useLocation()

  const handleNavClick = (targetPath) => {
    if (pathname === targetPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.scrollTo(0, 0)
    }
  }

  return (
    <header className="nav-container">
      <nav className="nav-bar">
        <NavLink to="/" className="nav-logo" aria-label="Home" onClick={() => handleNavClick('/')}>
          <img src="/nav-anim.gif" alt="Swirling cards animation" className="nav-logo-gif" />
        </NavLink>

        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end onClick={() => handleNavClick('/')}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/work" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => handleNavClick('/work')}>
              Work
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => handleNavClick('/about')}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => handleNavClick('/contact')}>
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
