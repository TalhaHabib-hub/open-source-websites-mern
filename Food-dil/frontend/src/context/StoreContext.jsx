
import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [foodList, setFoodList] = useState([]);
  const url = "http://localhost:4000"
  const [token, setToken] = useState("");
  const [cartItems, setcartItems] = useState({});

  const get_List = async () => {
    const list = await axios.get(`${url}/api/food/list`);
    setFoodList(list.data.data);
  }
  useEffect(() => {
    get_List();
  },[])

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
  };
  return (
    <StoreContext.Provider value={ContextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
