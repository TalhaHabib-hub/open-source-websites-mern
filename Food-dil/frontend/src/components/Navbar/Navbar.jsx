import React, { useState } from 'react'
import './Navbar.css'
import {assets} from '../../assets/frontend_assets/assets'
const Navbar = () => {
  //state for menu toggle
   const [menu,setMenu] = useState('home')


  return (
    <div className="navbar">
      <img src={assets.logo} alt="Logo" className="logo" />
      <ul className="navbar-menu">
        <li onClick={()=>setMenu('home')} className={menu==='home'?'active':''}>Home</li>
        <li onClick={()=>setMenu('about')} className={menu==='about'?'active':''}>About</li>
        <li onClick={()=>setMenu('mobile-app')} className={menu==='mobile-app'?'active':''}>mobile app</li>
        <li onClick={()=>setMenu('contact')} className={menu==='contact'?'active':''}>Contact</li>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="Search"  />
        <div className="navbar-search-icon">
          <img src={assets.basket_icon} alt="basket" />
          <div className="dot"></div>
        </div>
        <button>sign in</button>
      </div>
    </div>
  )
}

export default Navbar
