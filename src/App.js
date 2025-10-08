import React from "react";
import { Routes, Route } from "react-router-dom";
import Homepage from "./route/Homepage.jsx";
import AboutPage from "./route/AboutPage.jsx";
import ContactPage from "./route/ContactPage.jsx";
import Login from "./route/Login.jsx";
import Footer from "./Footer";
import Navbar from "./Navbar"; 
import Signup from "./route/Signup.jsx"; 
import Profile from "./Profile.jsx";
import { signinWithGoogle } from './firebase'; 

function App() {
  return (
    <div>
      <Navbar /> 
      <Routes>
        
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;