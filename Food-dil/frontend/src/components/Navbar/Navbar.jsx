import React, { useContext, useEffect, useState } from 'react'
import './Navbar.css'
import {assets} from '../../assets/frontend_assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'
const Navbar = ({ setLoginInPopup }) => {
  const navigate = useNavigate();
  const [menu, setMenu] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('food-dil-frontend-theme') === 'dark' ? 'dark' : 'light'
  ))
  const {getTotalCartAmount,token, setToken} = useContext(StoreContext)

  useEffect(() => {
    document.documentElement.dataset.siteTheme = theme
    window.localStorage.setItem('food-dil-frontend-theme', theme)
  }, [theme])

  const selectMenu = (selectedMenu) => {
    setMenu(selectedMenu)
    setIsMenuOpen(false)
  }


  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link to='/'><img src={assets.logo} alt="Logo" className="logo" /></Link>
      <ul id="navbar-menu" className={`navbar-menu${isMenuOpen ? ' is-open' : ''}`}>
        <li className={menu === 'home' ? 'active' : ''}>
          <Link to='/' onClick={() => selectMenu('home')}>Home</Link>
        </li>
        <li className={menu === 'about' ? 'active' : ''}>
          <a href='#explore-menu' onClick={() => selectMenu('about')}>Menu</a>
        </li>
        <li className={menu === 'mobile-app' ? 'active' : ''}>
          <a href='#app-download' onClick={() => selectMenu('mobile-app')}>Mobile app</a>
        </li>
        <li className={menu === 'contact' ? 'active' : ''}>
          <a href='#footer-display' onClick={() => selectMenu('contact')}>Contact</a>
        </li>
      </ul>
      <div className="navbar-right">
        <button className="navbar-icon-button" type="button" aria-label="Search">
          
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="7.2" />
            <path d="m16.1 16.1 4.2 4.2" />
          </svg>
        </button>
        <button
          className="navbar-theme-toggle"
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
        {token ?
          <div className="navbar-cart-icon">
            <Link to='/cart'>
              <svg viewBox="0 0 24 24" fill="none" role="img" aria-label="Shopping bag">
                <path d="M5.5 9h13l-1.2 10H6.7L5.5 9Z" />
                <path d="M9 9V7a3 3 0 0 1 6 0v2" />
              </svg>
            
            </Link>
            {getTotalCartAmount() === 0 ? '' : <div className="dot"></div>}
          </div> : ""}
        {!token?
          <button className="navbar-sign-in" onClick={() => setLoginInPopup(true)}>sign in</button> : <div className='profile-navbar'>
            <button className="profile-trigger" type="button" aria-label="Open profile menu">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
              </svg>
            </button>
            <ul className="nav-profile-dropdown">
              <li>
                <Link className="nav-profile-option" to="/cart">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5.5 9h13l-1.2 10H6.7L5.5 9Z" />
                    <path d="M9 9V7a3 3 0 0 1 6 0v2" />
                  </svg>
                  <span>Cart</span>
                </Link>
              </li>
              <li>
                <button
                  className="nav-profile-option"
                  type="button"
                  onClick={() => {
                    localStorage.removeItem('token')
                    setToken('')
                    navigate('/')
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M10 4H5v16h5" />
                    <path d="m14 16 4-4-4-4m4 4H9" />
                  </svg>
                  <span>Log out</span>
                </button>
              </li>
            </ul>
          </div>}
        <button
          className={`navbar-menu-toggle${isMenuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="navbar-menu"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}

export default Navbar
