import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext.jsx';
import FoodItem from '../FoodItem/FoodItem.jsx';

const FoodDisplay = ({category}) => {
  const { foodList, foodListLoading, foodListError } = useContext(StoreContext)
  const filteredFoodList = foodList.filter(
    (item) => category === "All" || item.category === category
  )
 
  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>
      {foodListLoading ? (
        <div className="food-display-status" role="status" aria-live="polite">
          <span className="food-display-loader" aria-hidden="true" />
          <span>Loading dishes...</span>
        </div>
      ) : foodListError ? (
        <p className="food-display-status food-display-error" role="alert">{foodListError}</p>
      ) : filteredFoodList.length === 0 ? (
        <p className="food-display-status" role="status">
          {foodList.length === 0 ? "No dishes are available right now." : "No dishes found in this category."}
        </p>
      ) : (
        <div className="food-display-list">
          {filteredFoodList.map((item) => (
            <FoodItem key={item._id} id={item._id} name={item.name} price={item.price} description={item.description} image={item.image} />
          ))}
        </div>
      )}
    </div>
  )
}

export default FoodDisplay
