import React, { useContext, useState } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext.jsx';
import FoodItem from '../FoodItem/FoodItem.jsx';
import { useEffect } from 'react';
import { assets } from '../../assets/frontend_assets/assets.js';

const FoodDisplay = ({category}) => {
  // const { food_list } = useContext(StoreContext);
  // const [foodList, setFoodList] = useState([]);
  const { foodList } = useContext(StoreContext)
 
  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {foodList.map((item, index) => (
          (category === "All" || item.category === category) && (
            <FoodItem key={index} id={item._id} name={item.name} price={item.price} description={item.description} image={item.image} />
          )
        ))}
      </div>
    </div>
  )
}

export default FoodDisplay
