import React, { use } from 'react'
import { useState } from 'react'
import './LoginPopUp.css'
import { assets } from '../../assets/frontend_assets/assets';
import axios from "axios"
import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';

const LoginPopUp = ({setLoginInPopup}) => {
  const [currState, setcurrState] = useState('sign-up');
  const {url,token,setToken,get_Cart_items_id} =useContext(StoreContext)
  const [data, setdata] = useState({
    name: '',
    email: '',
    password:'',
  })
  const handleSubmit = async (event) => {
    event.preventDefault();
    let newUrl = url;
    if (currState === 'sign-up') {
       newUrl += '/api/user/register'
    } else {
       newUrl += '/api/user/login'
   }
    const response = await axios.post(newUrl, data);
    if (response.data.success) {
      setToken(response.data.token);
      localStorage.setItem("token",response.data.token)
      setLoginInPopup(false);
      get_Cart_items_id();
    } else {
      alert(response.data.message)
    }
  }
 

  const onChangeHandler = (event) => {
    
    const name = event.target.name;
    const value = event.target.value;
    setdata(data=>({
      ...data, [name]: value
    }))
  }

  return (
    <div className='login-popup'>
      <form onSubmit={handleSubmit} className='login-popup-container'>
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img onClick={()=>setLoginInPopup(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-inputs">
          {currState==='sign-up'?<input onChange={onChangeHandler} value={data.name} name='name' type="text" required placeholder='i.e. Talha'/>:<></>}  
          <input onChange={onChangeHandler} name='email' value={data.email}  type="email" required placeholder='i.e. talha@gmail.com'/>
          <input onChange={onChangeHandler} value={data.password}  type="password" name='password' required placeholder='*******' />
        </div>
        <button type="submit">{currState === 'sign-up' ? 'Registe account' : 'Login'}</button>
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
