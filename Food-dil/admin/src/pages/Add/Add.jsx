import React from 'react'
import './Add.css'
import { assets } from '../../assets/admin_assets/assets'

const Add = () => {
  return (
    <div className="add">
      <form className="flex-col" onSubmit={(event) => event.preventDefault()}>
        <div className="add-img-upload flex-col">
          <p>Upload Image</p>
          <label htmlFor="image">
            <img src={assets.upload_area} alt="Choose a product image" />
          </label>
          <input type="file" id="image" name="image" accept="image/*" hidden required />
        </div>

        <div className="add-product-name flex-col">
          <label htmlFor="name">Product name</label>
          <input type="text" id="name" name="name" placeholder="Type here" required />
        </div>

        <div className="add-product-description flex-col">
          <label htmlFor="description">Product description</label>
          <textarea
            id="description"
            name="description"
            rows="6"
            placeholder="Write product description here"
            required
          />
        </div>

        <div className="add-category-price">
          <div className="add-category flex-col">
            <label htmlFor="category">Product category</label>
            <select id="category" name="category" defaultValue="" required>
              <option value="" disabled>Select category</option>
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Deserts">Deserts</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure Veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </select>
          </div>

          <div className="add-price flex-col">
            <label htmlFor="price">Product price</label>
            <input type="number" id="price" name="price" min="0" step="0.01" placeholder="$20" required />
          </div>
        </div>

        <button type="submit">ADD</button>
      </form>
    </div>
  )
}

export default Add
