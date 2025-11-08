import React from "react";
import Home from "./pages/home";
import { BrowserRouter, Route } from "react-router-dom";
import Room from "./pages/room";
import { Routes, Router } from "react-router-dom";
//import type Room from "./pages/Room";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="room/:roomId" element={<Room />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
