import React, { useContext } from 'react'
import './Header.css'
import { StoreContext } from '../../context/StoreContext'

const Header = () => {
  const { user } = useContext(StoreContext);
  return (
    <div className="header">
      <div className="header-content">
        <p className="header-greeting">
          {user ? (
            <>Welcome back, <strong>{user}</strong></>
          ) : (
            "Fresh from our kitchen"
          )}
        </p>
        <h2>A delicious meal is just a few clicks away.</h2>
        <p>Explore freshly prepared favorites, made with quality ingredients and delivered straight to your door.</p>
        <button>View Menu</button>
      </div>
    </div>
  )
}

export default Header
