import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Layout Components
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ViewCartBar from "./components/ViewCartBar";
import LoadingScreen from "./components/LoadingScreen";
import Chatbot from "./components/Chatbot";
import ScrollToTop from "./components/ScrollToTop";

// Pages
import About from "./pages/About";
import Cart from "./pages/Cart";
import Collection from "./pages/Collection";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import PlaceOrder from "./pages/PlaceOrder";
import Product from "./pages/Product";
import Verify from "./pages/Verify";
import CategoryPage from "./pages/CategoryPage";
import RequestCall from "./pages/RequestCall";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <ScrollToTop />
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      {/* ✅ Toast Notification */}
      <ToastContainer
        position="top-center"
        autoClose={1000}
        limit={1}
        hideProgressBar
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />

      {/* ✅ Global UI Components */}
      <Navbar />
      <SearchBar />

      {/* ✅ Main Routes */}
      <div className="pt-24 sm:pt-28 md:pt-32 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/place-order" element={<PlaceOrder />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/request-call" element={<RequestCall />} />
        </Routes>

        <Footer />
      </div>

      {/* ✅ Floating Cart Access */}
      <ViewCartBar />

      {/* ✅ Global AI Chatbot Assistant */}
      <Chatbot />
    </>
  );
};

export default App;
