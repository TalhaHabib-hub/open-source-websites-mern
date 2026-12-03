import React from 'react'
import './ExploreMenu.css'
import {menu_list} from '../../assets/frontend_assets/assets'
const ExploreMenu = ({ category, setCategory }) => {

  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore Our Menu</h1>
      <p className="explore-menu-text">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Animi excepturi consequuntur maiores atque? Cum sapiente quidem aperiam dicta quam atque maiores in unde accusamus ad! Corporis illum deleniti eaque repudiandae?
      </p>
      <div className="explore-menu-list">
        {menu_list.map((item, index) => (
          <div onClick={() => setCategory(prev=>prev === item.menu_name ? 'All' : item.menu_name)} key={index} className="explore-menu-item">
            <img className={category === item.menu_name ? 'active' : ''} src={item.menu_image} alt={item.menu_name} />
            <p>{item.menu_name}</p>
          </div>
        ))}
      </div>
      <hr />
    </div>
  )
}

export default ExploreMenu
