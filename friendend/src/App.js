import React from "react";
import "./App.css";

// Components
import Header from "./components/Header";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Main from "./components/Main";
import Course from "./components/Cource";
import Categories from "./components/Categories";
import Categories2 from "./components/Categories2";
import Guide from "./components/Guide";
import About from "./components/About";
import Buy from "./components/Buy";
import Instructors from "./components/Instructors";
import Customer from "./components/Customer";
import Journey from "./components/Journey";
import Educate from "./components/Educate";
import Footer from "./components/Footer";
import AllIns from "./components/AllInstru";

// React Router
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Home Component
function Home() {
  return (
    <>
      <Header />
      <Main />
      <Course />
      <Categories />
      <Guide />
      <Instructors />
      <Customer />
      <Journey />
      <Educate />
      <Footer />
    </>
  );
}

// App Component
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories2" element={<Categories2 />} />
        <Route path="/about/:id" element={<About />} />
        <Route path="/ins" element={<AllIns />} />
        <Route path="/buy" element={<Buy />} /> {/* ✅ Buy page route */}
      </Routes>
    </Router>
  );
}

export default App;
