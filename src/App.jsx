import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Card from "./components/card";
import ProductDetailed from "./components/ProductDetailed";

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/mycard" element={<Card />} />
        <Route path="/mycard/product/:id" element={<ProductDetailed />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
