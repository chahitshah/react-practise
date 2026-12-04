import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 32px',
        backgroundColor: '#222222',
        color: '#ffffff',
      }}
    >
      {/* Logo */}
      <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
        <Link to="/" style={{ color: '#ffffff', textDecoration: 'none' }}>
          Logo
        </Link>
      </div>

      {/* Links */}
      <ul
        style={{
          display: 'flex',
          listStyle: 'none',
          gap: '24px',
          margin: 0,
          padding: 0,
        }}
      >
        <li>
          <Link to="/" style={{ color: '#ffffff', textDecoration: 'none' }}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" style={{ color: '#ffffff', textDecoration: 'none' }}>
            About Us
          </Link>
        </li>
        <li>
          <Link to="/contact" style={{ color: '#ffffff', textDecoration: 'none' }}>
            Contact Us
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
