import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";

const Menu = () => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [username, setUsername] = useState("User");

  useEffect(() => {
    // Fetch username from auth
    const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:3002";
    axios
      .get(`${apiUrl}/verify`, { withCredentials: true })
      .then((res) => {
        if (res.data.status) {
          setUsername(res.data.user);
        }
      })
      .catch(() => {});
  }, []);

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = async () => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:3002";
      await axios.post(
        `${apiUrl}/logout`,
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.error("Logout failed:", err);
    }
    window.location.href = process.env.REACT_APP_FRONTEND_URL || "https://tradex-home.vercel.app";
  };

  // Generate avatar initials
  const initials = username
    ? username.slice(0, 2).toUpperCase()
    : "ZU";

  return (
    <div className="menu-container">
      <img src="/logo.png" alt="TradeX" width="50" />
      <NavLink to="/watchlist" className="watchlist-link" onClick={() => setIsProfileDropdownOpen(false)}>Watchlist</NavLink>
      <nav className="menus" aria-label="Dashboard">
        <ul>
          {["Dashboard", "Orders", "Holdings", "Positions", "Funds", "Apps"].map((label) => (
            <li key={label}>
              <NavLink
                to={label === "Dashboard" ? "/" : "/" + label.toLowerCase()}
                className={({ isActive }) => isActive ? "menu selected" : "menu"}
                onClick={() => setIsProfileDropdownOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <hr />
        <a
          href={process.env.REACT_APP_FRONTEND_URL || "https://tradex-home.vercel.app"}
          className="home-link"
        >
          ← TradeX Home
        </a>
        <button aria-label={`Account for ${username}`} className="profile" aria-expanded={isProfileDropdownOpen} onClick={handleProfileClick}>
          <span className="avatar">{initials}</span>
          <span className="username">{username}</span>
        </button>
        {isProfileDropdownOpen && (
          <button className="logout" onClick={handleLogout}>Logout</button>
        )}
      </nav>
    </div>
  );
};

export default Menu;
