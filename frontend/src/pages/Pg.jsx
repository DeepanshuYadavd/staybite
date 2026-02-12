import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Pg = () => {
  const [pgData, setPgData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPGs = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/pgs");
        const data = await response.json();
        setPgData(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching PGs:", error);
        setLoading(false);
      }
    };

    fetchPGs();
  }, []);

  if (loading) return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f8f9fa" }}>
      <h2 style={{ color: "#333", fontFamily: "'Poppins', sans-serif" }}>Loading Best PGs for you...</h2>
    </div>
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8f9fa",
      padding: "100px 20px 50px",
      fontFamily: "'Poppins', sans-serif"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header Section */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h1 style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#1a1a1a",
            marginBottom: "10px"
          }}>
            Find Your Perfect <span style={{ color: "#ff385c" }}>Space</span>
          </h1>
          <p style={{ color: "#666", fontSize: "1.1rem" }}>
            Discover trusted PGs with the best amenities in your city.
          </p>
        </div>

        {/* Grid Container */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "30px",
          paddingBottom: "40px"
        }}>
          {pgData.map((pg) => (
            <div key={pg._id} style={{
              background: "white",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
              position: "relative",
              display: "flex",
              flexDirection: "column"
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
              }}
            >
              {/* Image Section */}
              <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
                <img
                  src={pg.image}
                  alt={pg.name}
                  onError={(e) => e.target.src = "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.5s ease"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                />
                <span style={{
                  position: "absolute",
                  top: "15px",
                  left: "15px",
                  background: pg.type === "Boys" ? "#007bff" : pg.type === "Girls" ? "#e83e8c" : "#6610f2",
                  color: "white",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
                }}>
                  {pg.type}
                </span>
                <div style={{
                  position: "absolute",
                  bottom: "0",
                  left: "0",
                  right: "0",
                  height: "80px",
                  background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)"
                }}></div>
              </div>

              {/* Content Section */}
              <div style={{ padding: "24px", flex: "1", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "8px" }}>
                  <h2 style={{
                    fontSize: "1.4rem",
                    fontWeight: "700",
                    color: "#222",
                    margin: "0",
                    lineHeight: "1.3"
                  }}>
                    {pg.name}
                  </h2>
                </div>

                <p style={{
                  color: "#666",
                  fontSize: "0.95rem",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  {pg.city}
                </p>

                <div style={{
                  marginTop: "auto",
                  paddingTop: "20px",
                  borderTop: "1px solid #f0f0f0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}>
                  <div>
                    <span style={{ fontSize: "0.85rem", color: "#888", display: "block" }}>Starts from</span>
                    <span style={{ fontSize: "1.3rem", fontWeight: "700", color: "#ff385c" }}>₹{pg.rent} <span style={{ fontSize: "0.9rem", color: "#666", fontWeight: "400" }}>/mo</span></span>
                  </div>

                  <Link to={`/pg/${pg._id}`} style={{
                    textDecoration: "none",
                    background: "#222",
                    color: "white",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    transition: "background 0.3s"
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "#ff385c"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "#222"}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pg;
