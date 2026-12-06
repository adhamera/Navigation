/*
Name: Anusha Dhamera
Date: December 6, 2026
Assignment: React Router - Raspberry Pi
*/
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Raspberry from "./pages/Raspberry";
import Home from "./pages/Home";
import Importance from "./pages/Importance";
import Inventor from "./pages/Inventor";
import type { ReactElement } from "react";

// initializes the application and manages page routing
function App(): ReactElement {
  return (
    <Router>
      <Navbar />
     {/* defines the URL paths and corresponding page components */}
      <Routes>
        <Route path="/" element={<Raspberry />} />
        <Route path="/home" element={<Home />} />
        <Route path="/importance" element={<Importance />} />
        <Route path="/inventor" element={<Inventor />} />
      </Routes>
    </Router>
  );
}

export default App;
