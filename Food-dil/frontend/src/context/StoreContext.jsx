
import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [foodList, setFoodList] = useState([]);
  const url = "http://localhost:4000"
  const [token, setToken] = useState("");
  const [cartItems, setcartItems] = useState({});
  
  const get_Cart_items_id = async () => {
     const token = localStorage.getItem("token");
    const list_Cart = await axios.get(`${url}/api/cart/list`,{headers:{token}});
    setcartItems(list_Cart.data.data);
    console.log(list_Cart.data.data)
    /*
    console.log(cartItems);
    setcartItems doesn't change cartItems immediately. It tells React, "use this new value on the next render." The function that's running still holds the old cartItems, which is {}.
*/
  }
  useEffect(() => {
    get_Cart_items_id();
  },[])


  const get_List = async () => {
    const list = await axios.get(`${url}/api/food/list`);
    setFoodList(list.data.data);
  }
  useEffect(() => {
    get_List();
  },[])

  const addToCart = async (itemId) => {
    setcartItems((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(`${url}/api/cart/add`, { itemId },{headers:{token}})
      console.log(response);
      if (response.data.success) {
        console.log('items added',response.data)
      } else {
        get_Cart_items_id();
        console.log('items not added',response.data)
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

  const removeFromCart = async (itemId) => {
    setcartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }))
     try {
      const token = localStorage.getItem("token");
      const response = await axios.post(`${url}/api/cart/remove`, { itemId },{headers:{token}})
      console.log(response);
      if (response.data.success) {
        console.log('items removed',response.data)
      } else {
        get_Cart_items_id();
        console.log('items not added',response.data)
      }
    } catch (error) {
      console.log(error);
      get_Cart_items_id();
    }
  }

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const each in cartItems) {
      if (cartItems[each] > 0) {
        const info = foodList.find((item) => item._id === each);
        totalAmount += info.price * cartItems[each];
      }
    }
    return totalAmount;
  }
  useEffect(() => {
    if (localStorage.getItem('token')) {
      setToken(localStorage.getItem('token'))
    }
  },[])
 


  const ContextValue = {
   
    foodList,
    cartItems,
    setcartItems,
    removeFromCart,
    addToCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
    get_Cart_items_id,
  };
  return (
    <StoreContext.Provider value={ContextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
