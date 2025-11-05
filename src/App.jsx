import React, { useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import Homes from "./Page/Homes/Index";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./Shared/Navbar/Navbar";
import Contact from "./Components/Contact/Contact";
import Login from "./Components/ Login/ Login";


function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <div className=" w-full ">
      {/* <ScrollToTop /> */}

     
        <Navbar />
        <Routes>
          <Route path="/" element={<Homes />} />
           <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />


          
        </Routes>

      {/* WhatsApp  Button */}
      <a
        href="https://wa.me/917317018945"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 z-50 left-10 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition duration-300"
      >
        <FaWhatsapp size={30} />
      </a>

      
    </div>
  );
}

export default App;