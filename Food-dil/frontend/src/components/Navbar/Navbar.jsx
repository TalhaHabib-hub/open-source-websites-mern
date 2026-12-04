import React, { useContext, useState } from 'react'
import './Navbar.css'
import {assets} from '../../assets/frontend_assets/assets'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'
const Navbar = ({ setLoginInPopup}) => {
  //state for menu toggle
  const [menu, setMenu] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const {getTotalCartAmount} = useContext(StoreContext)

  const selectMenu = (selectedMenu) => {
    setMenu(selectedMenu)
    setIsMenuOpen(false)
  }


  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link to='/'><img src={assets.logo} alt="Logo" className="logo" /></Link>
      <ul id="navbar-menu" className={`navbar-menu${isMenuOpen ? ' is-open' : ''}`}>
        <Link href='/' onClick={() => selectMenu('home')} className={menu === 'home' ? 'active' : ''}>Home</Link>
        <a href='#explore-menu' onClick={() => selectMenu('about')} className={menu === 'about' ? 'active' : ''}>menu</a>
        <a href='#app-download' onClick={() => selectMenu('mobile-app')} className={menu === 'mobile-app' ? 'active' : ''}>mobile app</a>
        <a href='#footer-display' onClick={() => selectMenu('contact')} className={menu === 'contact' ? 'active' : ''}>Contact</a>
      </ul>
      <div className="navbar-right">
        <button className="navbar-icon-button" type="button" aria-label="Search">
          
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="7.2" />
            <path d="m16.1 16.1 4.2 4.2" />
          </svg>
        </button>
      <div className="navbar-cart-icon">
        <Link to='/cart'>
          <svg viewBox="0 0 24 24" fill="none" role="img" aria-label="Shopping bag">
            <path d="M5.5 9h13l-1.2 10H6.7L5.5 9Z" />
            <path d="M9 9V7a3 3 0 0 1 6 0v2" />
            </svg>
            
          </Link>
          {getTotalCartAmount()===0?'':<div className="dot"></div>}
        </div>
        <button className="navbar-sign-in" onClick={()=>setLoginInPopup(true)}>sign in</button>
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
