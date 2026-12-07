import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './List.css'
import {toast} from 'react-toastify'

const List = () => {
  const url = "http://localhost:4000"
  const [list, setList] = useState([])

  const fetchlist = async () => {
    const response = await axios.get(`${url}/api/food/list`)
    console.log(response.data);
    if (response.data.success) {
      setList(response.data.data);
    } else {
      toast.error("Error")
    }
  }
  useEffect(() => {
    fetchlist();
  },[])

  return (
    <section className="list-page">
      <header className="list-header">
        <div>
          <p className="list-eyebrow">YOUR CATALOG</p>
          <h1>Menu items</h1>
          <p className="list-subtitle">Manage the dishes available in your store.</p>
        </div>
        <div className="item-count">
          <span>{list.length}</span>
          {list.length === 1 ? ' item' : ' items'}
        </div>
      </header>

      {list.length > 0 ? (
        <div className="food-grid">
          {list.map((each) => (
            <article key={each._id} className="food-card">
              <div className="food-card-image">
                <img src={`${url}/images/${each.image}`} alt={each.name} />
                {each.category && <span className="food-category">{each.category}</span>}
              </div>
              <div className="food-card-content">
                <div className="food-card-heading">
                  <h2>{each.name}</h2>
                  <span className="food-price">{each.price}</span>
                </div>
                <p className="food-description">
                  {each.description || 'No description available.'}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="list-empty">
          <div className="empty-icon" aria-hidden="true">+</div>
          <h2>No menu items yet</h2>
          <p>Your dishes will appear here once they have been added.</p>
        </div>
      )}
    </section>
  )
}

export default List
