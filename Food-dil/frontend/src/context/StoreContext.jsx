
import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/frontend_assets/assets.js";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const url = "http://localhost:4000"
  const [token, setToken] = useState("");
  const [cartItems, setcartItems] = useState({});
  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setcartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setcartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removeFromCart = (itemId) => (
   setcartItems((prev)=>( {...prev,[itemId]:prev[itemId]-1}))
  )

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const each in cartItems) {
      if (cartItems[each] > 0) {
        const info = food_list.find((item) => item._id === each);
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
   
    food_list,
    cartItems,
    setcartItems,
    removeFromCart,
    addToCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
  };
  return (
    <StoreContext.Provider value={ContextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
