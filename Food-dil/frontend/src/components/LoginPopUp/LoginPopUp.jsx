import React from 'react'
import { useState } from 'react'
import './LoginPopUp.css'
import { assets } from '../../assets/frontend_assets/assets';
const LoginPopUp = ({setLoginInPopup}) => {
  const [currState, setcurrState] = useState('sign-up');
  return (
    <div className='login-popup'>
      <form action="" className='login-popup-container'>
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img onClick={()=>setLoginInPopup(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-inputs">
          {currState==='sign-up'?<input type="text" required placeholder='i.e. Talha'/>:<></>}  
          <input type="email" required placeholder='i.e. talha@gmail.com'/>
          <input type="password" required placeholder='*******' />
        </div>
        <button>{currState === 'sign-up' ? 'Registe account' : 'Login'}</button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use and privacy policy.</p>
        </div>
        {currState==='sign-up'?<p>Already have an account: <span onClick={()=>setcurrState('Login')}>Login</span></p>:<p>Create a new account? <span onClick={()=>setcurrState('sign-up')}>Sign up</span></p>}
      </form>
    </div>
  )
}

export default LoginPopUp
