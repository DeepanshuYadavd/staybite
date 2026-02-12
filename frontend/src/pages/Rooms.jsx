import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import ListingRow from "../component/ListingRow";

const RoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/rooms");
        const data = await response.json();
        setRooms(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching Rooms:", error);
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  const handleBookNow = async (room) => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to book a room");
      return;
    }

    // Extract numeric amount from price string
    const amount = parseInt(room.price.replace(/[^\d]/g, ""), 10);

    try {
      const response = await fetch("http://localhost:3000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          room: room._id,
          bookingType: "ROOM",
          amount: amount,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        toast.success("Booking request sent successfully! 🎉");
      } else {
        toast.error(data.message || "Booking failed");
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("Something went wrong");
    }
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f8f9fa" }}>
      <h2 style={{ fontFamily: "'Poppins', sans-serif", color: "#333" }}>Loading Luxury Rooms...</h2>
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

        <ListingRow title="Best Deals" />

        {/* Header Section */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h1 style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            color: "#1a1a1a",
            marginBottom: "10px"
          }}>
            Premium <span style={{ color: "#ff385c" }}>Rooms</span>
          </h1>
          <p style={{ color: "#666", fontSize: "1.1rem" }}>
            Comfortable stays for every budget.
          </p>
        </div>

        {/* Grid Container */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "30px",
          paddingBottom: "40px"
        }}>
          {rooms.map((room) => (
            <div key={room._id} style={{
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
                  src={room.image}
                  alt={room.name}
                  onError={(e) => e.target.src = "https://images.unsplash.com/photo-1522771753033-6a586611c74e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"}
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
                  right: "15px",
                  background: "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(4px)",
                  color: "white",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "0.85rem",
                  fontWeight: "600"
                }}>
                  {room.type || "Standard"}
                </span>
              </div>

              {/* Content Section */}
              <div style={{ padding: "24px", flex: "1", display: "flex", flexDirection: "column" }}>
                <div style={{ marginBottom: "15px" }}>
                  <h2 style={{
                    fontSize: "1.4rem",
                    fontWeight: "700",
                    color: "#222",
                    margin: "0 0 5px 0",
                    lineHeight: "1.3"
                  }}>
                    {room.name}
                  </h2>
                  <p style={{ color: "#ff385c", fontWeight: "700", fontSize: "1.2rem", margin: "0" }}>
                    {room.price}
                    <span style={{ fontSize: "0.9rem", color: "#888", fontWeight: "400" }}> / night</span>
                  </p>
                </div>

                {/* Features List */}
                <div style={{ marginBottom: "20px", flex: "1" }}>
                  {room.features && room.features.length > 0 ? (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {room.features.slice(0, 3).map((feature, i) => (
                        <span key={i} style={{
                          fontSize: "0.8rem",
                          color: "#555",
                          background: "#f0f2f5",
                          padding: "4px 10px",
                          borderRadius: "4px"
                        }}>
                          {feature}
                        </span>
                      ))}
                      {room.features.length > 3 && (
                        <span style={{ fontSize: "0.8rem", color: "#888", padding: "4px" }}>+{room.features.length - 3} more</span>
                      )}
                    </div>
                  ) : (
                    <p style={{ color: "#888", fontSize: "0.9rem", fontStyle: "italic" }}>Comfortable amenities included.</p>
                  )}
                </div>

                <div style={{ marginTop: "auto", borderTop: "1px solid #f0f0f0", paddingTop: "20px" }}>
                  <button
                    onClick={() => handleBookNow(room)}
                    style={{
                      width: "100%",
                      background: "#222",
                      color: "white",
                      padding: "12px",
                      borderRadius: "8px",
                      fontWeight: "600",
                      fontSize: "1rem",
                      border: "none",
                      cursor: "pointer",
                      transition: "background 0.3s"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "#ff385c"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "#222"}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoomsPage;
