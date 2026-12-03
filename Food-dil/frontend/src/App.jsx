import React from "react";
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Cart from "./pages/Cart/Cart";
import Footer from "./components/Footer/Footer";
import AppDownload from "./components/AppDownload/AppDownload";
import LoginPopUp from "./components/LoginPopUp/LoginPopUp";
import { useState } from "react";

const App = () => {
  const [logeInPopup, setLoginInPopup] = useState(false);
  return (
    <>
      {logeInPopup ? <LoginPopUp setLoginInPopup={setLoginInPopup} />:<></>}
      <div className="app">
        <Navbar  setLoginInPopup={setLoginInPopup} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/place-order" element={<PlaceOrder />} />
        </Routes>
      </div>
      <AppDownload />
      <Footer />
    </>
  );
};

export default App;
