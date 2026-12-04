//Talha here the concept of context is used to provide a global state to the application. The StoreContext is created using React's createContext function, and the StoreContextProvider component wraps its children with the StoreContext.Provider, allowing any child component to access the context value.
import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/frontend_assets/assets.js";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setcartItems] = useState({}); // {} empty object->We use it when we want to store multiple values as key-value pairs.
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

  //Talha useEffect is actually in which we can perform side effects in our components. It takes two arguments: a function that contains the side effect code, and an optional array of dependencies that determine when the effect should run. In this case, we are logging the cartItems state to the console whenever it changes. This is useful for debugging and monitoring the state of our application.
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
    console.log('total amount', getTotalCartAmount())
  }, [cartItems])


  const ContextValue = {
    // Add any state or functions you want to provide to the context here
    food_list, // now we can access the food_list in any component by using the useContext hook and passing the StoreContext as an argument. This allows us to manage the state of our application more efficiently and avoid prop drilling. This allows us to share data across components without having to pass props down through multiple levels of the component tree.
    cartItems,
    setcartItems,
    removeFromCart,
    addToCart,
  };
  return (
    <StoreContext.Provider value={ContextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
