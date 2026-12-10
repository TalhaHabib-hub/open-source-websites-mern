import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import "./List.css";
import { toast } from "react-toastify";

const List = ({url}) => {
  const [list, setList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const fetchlist = useCallback(async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
      if (response.data.success) {
        setList(response.data.data);
        setLoadError(false);
      } else {
        setLoadError(true);
        toast.error(response.data.message || "Error fetching food list");
      }
    } catch (error) {
      setLoadError(true);
      const message = axios.isAxiosError(error) ? error.response?.data?.message : null;
      toast.error(message || "Unable to load the food list");
    } finally {
      setIsLoading(false);
    }
  }, [url]);

  useEffect(() => {
    void fetchlist();
  }, [fetchlist]);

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
      <h1 className="list-page-title">All Foods List</h1>
      {isLoading ? (
        <p className="list-loading" role="status">Loading foods...</p>
      ) : loadError ? (
        <div className="list-load-error" role="alert">
          <p>Could not load the food list.</p>
          <button
            className="list-retry-button"
            type="button"
            onClick={() => {
              setIsLoading(true);
              void fetchlist();
            }}
          >
            Try again
          </button>
        </div>
      ) : list.length > 0 ? (
        <div className="food-table" role="table" aria-label="Menu items">
          <div className="food-table-header" role="row">
            <span role="columnheader">Image</span>
            <span role="columnheader">Name</span>
            <span role="columnheader">Category</span>
            <span role="columnheader">Price</span>
            <span role="columnheader">Action</span>
          </div>
          {list.map((each) => (
            <div key={each._id} className="food-table-row" role="row">
              <div className="food-table-item" role="cell">
                <img src={`${url}/images/${each.image}`} alt={each.name} />
              </div>
              <div className="food-table-title" role="cell">
                {each.name}
              </div>
              <div className="food-table-category" role="cell">
                {each.category || "-"}
              </div>
              <div className="food-table-price" role="cell">
                ${Number(each.price).toFixed(2)}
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
