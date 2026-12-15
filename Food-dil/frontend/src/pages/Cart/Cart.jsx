import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {StoreContext} from '../../context/StoreContext'
import './Cart.css'

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, foodList, removeFromCart, getTotalCartAmount, url, get_Cart_items_id } = useContext(StoreContext);
  useEffect(() => {
    get_Cart_items_id();
  },[])

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Item</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        {foodList.map((each) => {
          if (cartItems[each._id] > 0) {
            return (
              <div className="cart-item" key={each._id}>
                <img src={`${url}/images/${each.image}`} alt={each.name} />
                <p>{each.name}</p>
                <p>${each.price.toFixed(2)}</p>
                <p>{cartItems[each._id]}</p>
                <p className="cart-item-total">
                  ${(each.price * cartItems[each._id]).toFixed(2)}
                </p>
                <button
                  className="cart-item-remove"
                  type="button"
                  aria-label={`Remove one ${each.name} from cart`}
                  onClick={() => removeFromCart(each._id)}
                >
                  &times;
                </button>
              </div>
            );
          }
          return null;
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>{getTotalCartAmount()? '$2':'$0'}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>${getTotalCartAmount()&&getTotalCartAmount() + 2}</b>
            </div>
          </div>
          <button
            className="cart-checkout"
            type="button"
            onClick={() => navigate('/place-order')}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, enter it here</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder="Promo code" aria-label="Promo code" />
              <button type="button">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
