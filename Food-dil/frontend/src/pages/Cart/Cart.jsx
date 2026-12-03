import React from 'react'
import './Cart.css'

const Cart = () => {
  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-itms-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
      </div>
      <br />
      <hr />
    </div>
  )
}

export default Cart
