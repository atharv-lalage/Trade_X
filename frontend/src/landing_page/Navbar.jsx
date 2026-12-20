import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigationType } from "react-router-dom";
import axios from "axios";

function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const location = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    setOpen(false);
    if (navigationType !== "POP" && !location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location, navigationType]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 992px)");
    const close = () => setOpen(false);
    const onEscape = (event) => {
      if (event.key === "Escape") {
        close();
        toggleRef.current?.focus();
      }
    };
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onEscape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    // Verify auth status via cookie (not localStorage)
    const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:3002";
    axios
      .get(`${apiUrl}/verify`, { withCredentials: true })
      .then((res) => {
        if (res.data.status) {
          setIsLoggedIn(true);
          setUsername(res.data.user);
        }
      })
      .catch(() => {
        setIsLoggedIn(false);
      });
  }, []);

  const handleLogout = async () => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:3002";
      await axios.post(
        `${apiUrl}/logout`,
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.error("Logout error:", err);
    }
    setIsLoggedIn(false);
    setUsername("");
    window.location.href = "/";
  };

  return (
    <nav
      aria-label="Main"
      className="navbar navbar-expand-lg border-bottom sticky-top"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
      style={{
        backgroundColor: "#FFF",
        paddingTop: "0.5rem",
        paddingBottom: "0.5rem",
        minHeight: "56px",
      }}
    >
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center m-0" to="/" onClick={() => setOpen(false)}>
          <span
            style={{
              fontWeight: 600,
              color: "#3b82f6",
              fontSize: "1.75rem",
              letterSpacing: "1px",
            }}
          >
            TradeX
          </span>
        </Link>
        <button
          type="button"
          ref={toggleRef}
          className="navbar-toggler"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="site-links"
          onClick={() => setOpen(!open)}
        >
          {open ? <span aria-hidden="true">&times;</span> : <span className="navbar-toggler-icon" />}
        </button>
        {open && (
          <div className="nav-backdrop d-lg-none" aria-hidden="true" onClick={() => setOpen(false)} />
        )}
        <ul
          id="site-links"
          className={`navbar-nav gap-lg-3 align-items-lg-center ${open ? "d-flex" : "d-none d-lg-flex"}`}
          onClick={() => setOpen(false)}
        >
          {["About", "Product", "Pricing", "Support"].map((label) => (
            <li className="nav-item" key={label}>
              <NavLink className="nav-link" to={"/" + label.toLowerCase()}>
                {label}
              </NavLink>
            </li>
          ))}
          {isLoggedIn && (
            <li className="nav-item">
              <a
                className="nav-link"
                href={process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001"}
                style={{
                  cursor: "pointer",
                  color: "#4184f3",
                  fontWeight: "500",
                }}
              >
                Dashboard
              </a>
            </li>
          )}
          {isLoggedIn ? (
            <li className="nav-item d-flex align-items-center gap-2">
              <span
                style={{
                  fontSize: "0.85rem",
                  color: "#666",
                }}
              >
                Hi, {username}
              </span>
              <button
                className="nav-link btn btn-link"
                style={{
                  color: "#dc2626",
                  textDecoration: "none",
                  fontSize: "0.9rem",
                }}
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          ) : (
            <li className="nav-item">
              <NavLink className="nav-link" to="/signup">
                Login/Signup
              </NavLink>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
