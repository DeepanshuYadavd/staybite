import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/signin");
  };

  return (
    <header className="navbar">
      {/* LOGO */}
      <Link to="/" className="logo">
        <span className="logo-stay">stay</span>
        <span className="logo-bite">Bite</span>
      </Link>



      {/* AUTH */}

      {user ? (
        user.role === "ADMIN" ? (
          // ADMIN HEADER CONTENT
          <>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
              {["bookings", "pg", "room", "food"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => navigate(`/admin?tab=${tab}`)}
                  style={{
                    padding: "10px 20px",
                    background: new URLSearchParams(window.location.search).get("tab") === tab ? "#ff385c" : "#ddd",
                    color: new URLSearchParams(window.location.search).get("tab") === tab ? "white" : "#333",
                    border: "none",
                    borderRadius: "20px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    textTransform: "capitalize"
                  }}
                >
                  {tab === "bookings" ? "Manage Bookings" : `Add ${tab}`}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <span style={{ color: "white", fontWeight: "bold" }}>Hi Admin</span>
              <button onClick={handleLogout} className="signup" style={{ cursor: "pointer", background: "red", border: "none" }}>
                Sign Out
              </button>
            </div>
          </>

        ) : (
          <>
            {/* NAV LINKS */}
            <nav className="nav-links">
              <NavLink to="/" className="link">
                Home
              </NavLink>
              <NavLink to="/Pg" className="link">
                PG
              </NavLink>
              <NavLink to="/Rooms" className="link">
                Rooms
              </NavLink>
              <NavLink to="/Food" className="link">
                Food
              </NavLink>
              <NavLink to="/Aboutus" className="link">
                About Us
              </NavLink>
              <NavLink to="/Contactus" className="link">
                Contact
              </NavLink>
            </nav>


            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ color: "white" }}>Hi, {user.fullName.split(" ")[0]}</span>
              <Link to="/my-bookings" style={{ color: "white", textDecoration: "none" }}>My Bookings</Link>
              <button onClick={handleLogout} className="signup" style={{ cursor: "pointer" }}>
                Logout
              </button>
            </div>
          </>
        )
      ) : (
        <>
          <nav className="nav-links">
            <NavLink to="/" className="link">
              Home
            </NavLink>
            <NavLink to="/Pg" className="link">
              PG
            </NavLink>
            <NavLink to="/Rooms" className="link">
              Rooms
            </NavLink>
            <NavLink to="/Food" className="link">
              Food
            </NavLink>
            <NavLink to="/Aboutus" className="link">
              About Us
            </NavLink>
            <NavLink to="/Contactus" className="link">
              Contact
            </NavLink>
          </nav>

          <div className="auth">
            <Link to="/signin" className="signup">
              Sign in
            </Link>
            <Link to="/signup" className="signup">
              Sign up
            </Link>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
