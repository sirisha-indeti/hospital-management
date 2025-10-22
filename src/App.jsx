import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Home from "./Home.jsx";
import Doctors from "./Doctors.jsx";
import Patients from "./Patients.jsx";
import Login from "./Login.jsx";
import Register from "./Register.jsx";

function App() {
  return (
     <BrowserRouter> 
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
       </BrowserRouter>
    
  );
}

export default App;


