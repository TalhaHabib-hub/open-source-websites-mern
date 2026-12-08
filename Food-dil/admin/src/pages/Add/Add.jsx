import React, { useState } from "react";
import axios from "axios";
import "./Add.css";
import { toast } from "react-toastify";

const Add = ({url}) => {
  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
  });
  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData({ ...data, [name]: value });
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("image", image);
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", Number(data.price));
    formData.append("category", data.category);
    const response = await axios.post(`${url}/api/food/add`, formData);
    if (response.data.success) {
      setData({
        name: "",
        description: "",
        category: "",
        price: "",
      });
      setImage(false);
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message);
    }
  };

  return (
    <main className="add-page">
      <header className="add-page-heading">
        <div>
          <span className="add-page-eyebrow">MENU MANAGEMENT</span>
          <h1>Add a new dish</h1>
          <p>Give your next menu favorite a name, a story, and a spot on the menu.</p>
        </div>
        <span className="add-page-heading__icon" aria-hidden="true">✦</span>
      </header>

      <div className="add">
        <form className="flex-col" onSubmit={onSubmitHandler}>
          <div className="add-form-heading">
            <div>
              <h2>Dish details</h2>
              <p>Fields marked below are required.</p>
            </div>
            <span>NEW MENU ITEM</span>
          </div>

          <div className="add-img-upload flex-col">
            <p>Dish photo</p>
            <input
              className="add-image-input"
              onChange={(e) => setImage(e.target.files[0])}
              type="file"
              id="image"
              name="image"
              accept="image/*"
              aria-label="Upload dish photo"
              required
            />
            <label htmlFor="image">
              {image ? (
                <img
                  className="add-image-preview"
                  src={URL.createObjectURL(image)}
                  alt="Preview of the selected dish"
                />
              ) : (
                <>
                  <span className="add-upload-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14.5v4A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-4" />
                    </svg>
                  </span>
                  <span className="add-upload-title">Click to upload a photo</span>
                  <span className="add-upload-formats">PNG, JPG or WEBP</span>
                </>
              )}
            </label>
            <span className="add-upload-hint">A clear, appetizing photo works best.</span>
          </div>

          <div className="add-product-name flex-col">
            <label htmlFor="name">Dish name</label>
            <input
              onChange={onChangeHandler}
              value={data.name}
              type="text"
              id="name"
              name="name"
              placeholder="e.g. Creamy tomato pasta"
              required
            />
          </div>

          <div className="add-product-description flex-col">
            <label htmlFor="description">Description</label>
            <textarea
              onChange={onChangeHandler}
              value={data.description}
              id="description"
              name="description"
              rows="4"
              placeholder="Tell guests what makes this dish special..."
              required
            />
          </div>

          <div className="add-category-price">
            <div className="add-category flex-col">
              <label htmlFor="category">Category</label>
              <select
                onChange={onChangeHandler}
                value={data.category}
                id="category"
                name="category"
                required
              >
                <option value="" disabled>
                  Select a category
                </option>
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
              <label htmlFor="price">Price</label>
              <div className="add-price-input">
                <span aria-hidden="true">$</span>
                <input
                  onChange={onChangeHandler}
                  value={data.price}
                  type="number"
                  id="price"
                  name="price"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
          </div>

          <div className="add-form-footer">
            <span>Ready to share something delicious?</span>
            <button type="submit">
              Add to menu <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Add;
