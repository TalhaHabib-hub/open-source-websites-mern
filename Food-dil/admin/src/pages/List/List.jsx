import React, { useEffect, useState } from "react";
import axios from "axios";
import "./List.css";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const List = ({url}) => {
  const [list, setList] = useState([]);

  const fetchlist = async () => {
    const response = await axios.get(`${url}/api/food/list`);
    console.log(response.data);
    if (response.data.success) {
      setList(response.data.data);
    } else {
      toast.error("Error");
    }
  };
  useEffect(
    () => {
      fetchlist();
    },
    []
  );
  const handleDelete = async (id) => {
    
    const response = await axios.post(`${url}/api/food/remove`,{ id:id });
    if (response.data.success) {
      fetchlist();
      toast.success(response.data.message);
    } else {
      toast.error(response.data.message || "Error removing food");
    }
  };
  return (
    <section className="list-page">
      <header className="list-page-heading">
        <div>
          <span className="list-page-eyebrow">MENU MANAGEMENT</span>
          <h1>Your menu</h1>
          <p>Keep your dishes looking their best and ready to order.</p>
        </div>
        <div className="list-page-heading__actions">
          <span className="list-item-count">{list.length} {list.length === 1 ? "dish" : "dishes"}</span>
          <Link className="list-add-link" to="/add">
            <span aria-hidden="true">+</span> Add a dish
          </Link>
        </div>
      </header>
      {list.length > 0 ? (
        <div className="food-table" role="table" aria-label="Menu items">
          <div className="food-table-header" role="row">
            <span role="columnheader">Item</span>
            <span role="columnheader">Title</span>
            <span role="columnheader">Price</span>
            <span role="columnheader">Category</span>
            <span role="columnheader">Description</span>
            <span role="columnheader">Remove</span>
          </div>
          {list.map((each) => (
            <div key={each._id} className="food-table-row" role="row">
              <div className="food-table-item" role="cell">
                <img src={`${url}/images/${each.image}`} alt={each.name} />
              </div>
              <div className="food-table-title" role="cell" data-label="Title">
                {each.name}
              </div>
              <div className="food-table-price" role="cell" data-label="Price">
                ${Number(each.price).toFixed(2)}
              </div>
              <div className="food-table-category" role="cell" data-label="Category">
                {each.category || "-"}
              </div>
              <div className="food-table-description" role="cell" data-label="Description">
                {each.description || "-"}
              </div>
              <div className="food-table-remove" role="cell">
                <button
                  className="delete-button"
                  type="button"
                  aria-label={`Delete ${each.name}`}
                  onClick={() => handleDelete(each._id)}
                >
                  &times;
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="list-empty">
          <div className="empty-icon" aria-hidden="true">
            +
          </div>
          <h2>No menu items yet</h2>
          <p>Your dishes will appear here once they have been added.</p>
        </div>
      )}
    </section>
  );
};

export default List;
