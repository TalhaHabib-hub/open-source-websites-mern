import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
const PlaceOrder = () => {
  
  const { token, foodList, getTotalCartAmount, cartItems } = useContext(StoreContext)
  const [data, setData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"",
    city:"",
    state:"",
    zipcode: "",
    country: "",
    phone:"",
  })

  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setData((prevData) => ({
      ...prevData,[name]:value,
    }))
  }

  return (
    <form className='place-order'>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input type="text" name="firstName" value={data.firstName} onChange={onChangeHandler} placeholder='First Name' />
          <input type="text" name="lastName" value={data.lastName} onChange={onChangeHandler} placeholder='Last Name' />
        </div>
        <input type="email" name="email" value={data.email} onChange={onChangeHandler} placeholder='Emails Address' />
        <input type="text" name="street" value={data.street} onChange={onChangeHandler} placeholder='street' />
        <div className="multi-fields">
          <input type="text" name="city" value={data.city} onChange={onChangeHandler} placeholder='City' />
          <input type="text" name="state" value={data.state} onChange={onChangeHandler} placeholder='State' />
        </div>
        <div className="multi-fields">
          <input type="text" name="zipcode" value={data.zipcode} onChange={onChangeHandler} placeholder='Zip Code' />
          <input type="text" name="country" value={data.country} onChange={onChangeHandler} placeholder='Country' />
        </div>
        <input type="text" name="phone" value={data.phone} onChange={onChangeHandler} placeholder='Phone' />
      </div>
      <div className="place-order-right">
         <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>{!getTotalCartAmount() ? '$0' : '$2'}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>${getTotalCartAmount() && `${getTotalCartAmount() + 2}`}</b>
            </div>
          </div>
          <button
            className="cart-checkout"
            type="button"
            onClick={() => navigate('/place-order')}
          >
            PROCEED TO PAYMENT
          </button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
