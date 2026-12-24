import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [foodList, setFoodList] = useState([]);
  const [currState, setcurrState] = useState('sign-up');
  const [foodListLoading, setFoodListLoading] = useState(true);
  const [foodListError, setFoodListError] = useState("");
  const url = "http://localhost:4000";
  const [token, setToken] = useState(
  () => localStorage.getItem("token") || ""
);
  const [cartItems, setcartItems] = useState({});
  const [user, setUser] = useState("");

  const get_Cart_items_id = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setcartItems({});
      return;
    }
    const list_Cart = await axios.get(`${url}/api/cart/list`, {
      headers: { token },
    });
    setcartItems(list_Cart.data.success ? list_Cart.data.data : {});
    /*
    console.log(cartItems);
    setcartItems doesn't change cartItems immediately. It tells React, "use this new value on the next render." The function that's running still holds the old cartItems, which is {}.
*/
  };
  let data2;
  const get_the_user = async (saved_token) => {
    if (saved_token) {
      const response = await axios.get(`${url}/api/user/name`, {
        headers: { token:saved_token },
      });
      console.log(response);
      setUser(response.data.name);
    } else {
      setUser("");
      return;
    }
  };
  useEffect(() => {
    get_the_user(token
      
    );
  },[token])

  const get_List = async () => {
    setFoodListLoading(true);
    setFoodListError("");
    try {
      const list = await axios.get(`${url}/api/food/list`);
      if (!list.data.success) {
        setFoodList([]);
        setFoodListError(
          list.data.message || "The dishes could not be loaded.",
        );
        return;
      }
      setFoodList(Array.isArray(list.data.data) ? list.data.data : []);
    } catch (error) {
      console.error("Failed to load dishes:", error);
      setFoodList([]);
      setFoodListError(
        "Could not load dishes. Please check your connection and try again.",
      );
    } finally {
      setFoodListLoading(false);
    }
  };
  useEffect(() => {
    const saved_token = localStorage.getItem("token") || "";
    setToken(saved_token);
    if (saved_token) {
      get_the_user(saved_token);
    }
    get_List();
    if (token) {
      get_Cart_items_id();
    }
  }, []);

  const addToCart = async (itemId) => {
    setcartItems((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
    try {
      const response = await axios.post(
        `${url}/api/cart/add`,
        { itemId },
        { headers: { token } },
      );
      if (response.data.success) {
        console.log("items added", response.data);
      } else {
        get_Cart_items_id();
        console.log("items not added", response.data);
      }
    } catch (error) {
      console.log(error);
      get_Cart_items_id();
    }
    // if (!cartItems[itemId]) {
    //   setcartItems((prev) => ({ ...prev, [itemId]: 1 }));
    // } else {
    //   setcartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    // }
  };
  const getTotalCartAmount = () => {
    let totalAmount = 0;
    if (cartItems) {
      for (const each in cartItems) {
        if (cartItems[each] > 0) {
          const info = foodList.find((item) => item._id === each);
          if (info) {
            totalAmount += info.price * cartItems[each];
          }
        }
      }
    }
    return totalAmount;
  };
  const removeFromCart = async (itemId) => {
    setcartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    try {
      const response = await axios.post(
        `${url}/api/cart/remove`,
        { itemId },
        { headers: { token } },
      );
      if (response.data.success) {
        console.log("items removed", response.data);
      } else {
        get_Cart_items_id();
        console.log("items not added", response.data);
      }
    } catch (error) {
      console.log(error);
      get_Cart_items_id();
      getTotalCartAmount();
    }
  };

  const ContextValue = {
    foodList,
    foodListLoading,
    foodListError,
    cartItems,
    setcartItems,
    removeFromCart,
    addToCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
    get_Cart_items_id,
    user,
  };
  return (
    <StoreContext.Provider value={ContextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
