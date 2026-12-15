import React, { useContext, useState } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/frontend_assets/assets.js'
import { StoreContext } from '../../context/StoreContext.jsx';

const FoodItem = ({ id, name, price, description, image }) => {
  const {url} = useContext(StoreContext)
  const [itemCount, setItemCount] = useState(0);
  const { addToCart, removeFromCart, cartItems, token,list_cart } = useContext(StoreContext);

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img className="food-item-img" src={`${url}/images/${image}`} alt={name} />
        {token?
          <>
          {
            !cartItems[id] ? <img onClick={
            () => addToCart(id)} src={assets.add_icon_white} alt='' className='add' /> : <div className='food-item-counter'> 
              <img onClick={()=>removeFromCart(id)}  src={assets.remove_icon_red} alt="" />
              <p>{cartItems[id]}</p>
              <img onClick={()=>addToCart(id)}  src={assets.add_icon_green} alt="" />
              </div>
              
        }</>:<></>
        }
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img className="food-item-rating-stars" src={assets.rating_starts} alt="star" />
        
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price.toFixed(2)}</p>
      </div>
    </div>
  )
}

export default FoodItem
