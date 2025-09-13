import { Route, Routes, useLocation } from "react-router-dom";
import React from "react";
import Header from "./components/header/header.jsx";
import Home from "./components/home/Home.jsx";
import Login from "./components/login/Login.jsx";
import Signup from "./components/signup/Signup.jsx";

function App() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Show Header only on home page */}
      {location.pathname === "/" && <Header />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
