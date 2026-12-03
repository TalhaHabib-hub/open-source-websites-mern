//Talha here the concept of context is used to provide a global state to the application. The StoreContext is created using React's createContext function, and the StoreContextProvider component wraps its children with the StoreContext.Provider, allowing any child component to access the context value.
import { createContext, useState } from "react";
import { food_list } from "../assets/frontend_assets/assets.js";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartCount, setcartCount] = useState({});
  

  const ContextValue = {
    // Add any state or functions you want to provide to the context here
     food_list,// now we can access the food_list in any component by using the useContext hook and passing the StoreContext as an argument. This allows us to manage the state of our application more efficiently and avoid prop drilling. This allows us to share data across components without having to pass props down through multiple levels of the component tree.
  };
  return (
    <StoreContext.Provider value={ContextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
