// src/components/Header.jsx

import React, { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaYoutube,
  FaGlobeAsia,
  FaSearch,
} from "react-icons/fa";
import "./header.css";
import Logo from "../assets/logo.jpg"
import Advertisement from "../assets/subisu.jpeg"
import { Link, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Category from "../pages/Category";
function Header() {
  let [data, setData] = useState([])
  useEffect(() => {
    fetch("https://www.bankingkhabar.com/wp-json/wp/v2/categories").then(a => a.json()).then(b => setData(b))
  }, [])
  return (
    <>
      {/* ================= TOPBAR ================= */}
      <div className="topbar py-2">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center flex-wrap">

            {/* DATE */}
            <div className="top-date">
              वि सं २०८३ बैशाख २४ बिहिबार
            </div>

            {/* RIGHT SIDE */}
            <div className="top-icons d-flex align-items-center gap-3">

              {/* LANGUAGE */}
              <span className="language d-flex align-items-center gap-1">
                <FaGlobeAsia />
                English
              </span>

              {/* SOCIAL ICONS */}
              <FaFacebookF className="icon" />
              <FaYoutube className="icon" />

            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN HEADER ================= */}
      <div className="main-header py-4">
        <div className="container">
          <div className="row align-items-center">

            {/* LOGO */}
            <div className="col-lg-3 col-md-12 text-center text-lg-start mb-3 mb-lg-0">
              <img
                src={Logo}
                alt="logo"
                className="img-fluid logo"
              />
            </div>

            {/* ADVERTISEMENT */}
            <div className="col-lg-6 col-md-8 mb-3 mb-lg-0 text-center">
              <img
                src={Advertisement}
                alt="advertisement"
                className="img-fluid ad-banner"
              />
            </div>

            {/* SEARCH BOX */}
            <div className="col-lg-3 col-md-4">
              <div className="search-box">

                <input
                  type="text"
                  placeholder="समाचार खोजुहोस्..."
                  className="form-control"
                />

                <button>
                  <FaSearch />
                </button>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/*Navbar*/}
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container">

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 justify-content-between w-100">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">Home</Link>
              </li>
              {data.map(a => (
                <li className="nav-item" key={a.id}>
                  <Link className="nav-link" to={`/category/${a.id}`}>{a.name}</Link>
                </li>
              ))}


            </ul>

          </div>
        </div>
      </nav>

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/category/:cid/" element={<Category/>}/>
    </Routes>
    </>
  );
}

export default Header;