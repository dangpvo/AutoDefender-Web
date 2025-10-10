import React from "react";
import "./Header.css";
import { ASSETS } from "../../assets/assets";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../../utils/supabaseClient";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentView =
    location.pathname === "/3d"
      ? "3d"
      : location.pathname === "/in-car"
      ? "incar"
      : "2d";

  const handleChange = (e) => {
    const value = e.target.value;
    if (value === "2d") {
      navigate("/");
    } else if (value === "3d") {
      navigate("/3d");
    } else if (value === "incar") {
      navigate("/in-car");
    }
  };

  const handleLogout = () => {
    supabase.auth.signOut();
    localStorage.removeItem("verrpv-token");
    navigate("/login");
  };

  return (
    <header>
      <div className="header-wrapper">
        <div className="header-left">
          <div className="header__logo">
            <img src={ASSETS.logo_2} alt="" />
          </div>
        </div>
        <div className="header-right">
          <select value={currentView} onChange={handleChange}>
            <option value="2d">View 2D</option>
            <option value="3d">View 3D</option>
            <option value="incar">Dashboard</option>
          </select>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
