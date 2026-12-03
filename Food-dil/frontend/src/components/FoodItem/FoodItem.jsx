import React, { useState } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/frontend_assets/assets.js'

const FoodItem = ({ _id, name, price, description, image }) => {
  const [itemCount, setItemCount] = useState(0);
  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img className="food-item-img" src={image} alt={name} />
          {
            !itemCount ? <img onClick={
            () => setItemCount(prev => prev + 1)} src={assets.add_icon_white} alt='' className='add' /> : <div className='food-item-counter'> 
              <img onClick={()=>setItemCount(prev=>prev - 1)}  src={assets.remove_icon_red} alt="" />
              <p>{itemCount}</p>
              <img onClick={()=>setItemCount(prev=>prev + 1)}  src={assets.add_icon_green} alt="" />
            </div>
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
