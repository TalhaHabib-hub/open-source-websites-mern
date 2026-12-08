import React, { useEffect, useState } from 'react'
import './Navbar.css'
import { assets } from "../../assets/admin_assets/assets"
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('food-dil-admin-theme') === 'dark' ? 'dark' : 'light'
  ))

  useEffect(() => {
    document.documentElement.dataset.adminTheme = theme
    window.localStorage.setItem('food-dil-admin-theme', theme)
  }, [theme])

  return (
    <header className='navbar'>
      <Link to="/" aria-label="Go to admin home">
        <img className='logo' src={assets.logo} alt="Food Dil admin home" />
      </Link>
      <div className="navbar-actions">
        <button
          className="theme-toggle"
          type="button"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={theme === 'dark'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z" />
            </svg>
          )}
        </button>
        <img className='profile' src={assets.profile_image} alt="Admin profile" />
      </div>
    </header>
  )
}

export default Navbar
