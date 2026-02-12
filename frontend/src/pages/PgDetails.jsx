import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
const PgDetails = () => {
  const { id } = useParams();
  const [pg, setPg] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchPG = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/pgs/${id}`);
        if (!response.ok) {
          throw new Error("PG not found");
        }
        const data = await response.json();
        setPg(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching PG:", error);
        setLoading(false);
      }
    };

    fetchPG();
  }, [id]);

  const handleBookNow = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to book this PG");
      return;
    }

    // Extract numeric amount from rent string
    const amount = parseInt(pg.rent.replace(/[^\d]/g, ""), 10);

    try {
      const response = await fetch("http://localhost:3000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          pg: pg._id,
          bookingType: "PG",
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
      <h2 style={{ fontFamily: "'Poppins', sans-serif", color: "#333" }}>Loading Details...</h2>
    </div>
  );

  if (!pg) return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f8f9fa" }}>
      <h2 style={{ fontFamily: "'Poppins', sans-serif", color: "#333" }}>PG Not Found</h2>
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

        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          style={{
            background: "none",
            border: "none",
            fontSize: "1rem",
            color: "#666",
            cursor: "pointer",
            marginBottom: "20px",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "0"
          }}
          onMouseEnter={(e) => e.target.style.color = "#ff385c"}
          onMouseLeave={(e) => e.target.style.color = "#666"}
        >
          ← Back
        </button>

        {/* Title Header */}
        <div style={{ marginBottom: "30px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "5px" }}>
            <span style={{ background: "#ff385c", color: "white", padding: "4px 10px", borderRadius: "20px", fontSize: "0.8rem", fontWeight: "bold" }}>{pg.type}</span>
            <span style={{ color: "#666", fontSize: "0.9rem" }}>ID: {pg._id.slice(-6)}</span>
          </div>
          <h1 style={{ fontSize: "2.5rem", color: "#222", margin: "10px 0" }}>{pg.name}</h1>
          <p style={{ color: "#666", fontSize: "1.1rem" }}>📍 {pg.city} </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "40px", alignItems: "start" }}>

          {/* Left Column: Image & Details */}
          <div style={{ gridColumn: "span 2" }}>
            {/* Main Image */}
            <div style={{
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              height: "500px",
              marginBottom: "40px",
              background: "#fff"
            }}>
              <img
                src={pg.image}
                alt={pg.name}
                onError={(e) => e.target.src = "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            {/* About Section */}
            <div style={{ background: "white", padding: "30px", borderRadius: "16px", boxShadow: "0 5px 15px rgba(0,0,0,0.05)", marginBottom: "30px" }}>
              <h2 style={{ borderBottom: "1px solid #eee", paddingBottom: "15px", marginBottom: "20px", color: "#333" }}>About this Place</h2>
              <p style={{ lineHeight: "1.8", color: "#555", fontSize: "1.05rem" }}>
                {pg.description || "Experience comfort and convenience at its best. This PG offers a perfect blend of modern amenities and a homely atmosphere, making it an ideal choice for students and working professionals."}
              </p>
            </div>

            {/* Amenities Section - Placeholder if no amenities data */}
            <div style={{ background: "white", padding: "30px", borderRadius: "16px", boxShadow: "0 5px 15px rgba(0,0,0,0.05)", marginBottom: "30px" }}>
              <h2 style={{ borderBottom: "1px solid #eee", paddingBottom: "15px", marginBottom: "20px", color: "#333" }}>Amenities</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "15px" }}>
                {["Wi-Fi", "AC", "Power Backup", "Housekeeping", "Security", "Meals"].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", color: "#555" }}>
                    <span style={{ color: "#ff385c" }}>✓</span> {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Section */}
            <div style={{ background: "white", padding: "30px", borderRadius: "16px", boxShadow: "0 5px 15px rgba(0,0,0,0.05)" }}>
              <h2 style={{ borderBottom: "1px solid #eee", paddingBottom: "15px", marginBottom: "20px", color: "#333" }}>Guest Reviews</h2>
              {pg.reviews && pg.reviews.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {pg.reviews.map((r, i) => (
                    <div key={i} style={{ background: "#f9f9f9", padding: "15px", borderRadius: "10px" }}>
                      <p style={{ margin: 0, color: "#444" }}>"{r}"</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: "#888", fontStyle: "italic" }}>No reviews yet.</p>
              )}
            </div>

          </div>

          {/* Right Column: Booking Card (Sticky) */}
          <div style={{ position: "sticky", top: "120px", minWidth: "300px" }}>
            <div style={{
              background: "white",
              padding: "30px",
              borderRadius: "20px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
              border: "1px solid #eee"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: "20px" }}>
                <div>
                  <span style={{ fontSize: "1.8rem", fontWeight: "700", color: "#222" }}>₹{pg.rent}</span>
                  <span style={{ color: "#666" }}> / month</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "5px", color: "#ff385c", fontWeight: "bold" }}>
                  ⭐ 4.5 <span style={{ color: "#888", fontWeight: "normal", fontSize: "0.9rem" }}>(12 reviews)</span>
                </div>
              </div>

              <div style={{ background: "#f8f9fa", padding: "15px", borderRadius: "10px", marginBottom: "20px", border: "1px solid #eee" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "0.9rem" }}>
                  <span style={{ color: "#666" }}>Move-in Date</span>
                  <span style={{ fontWeight: "bold", color: "#333" }}>{new Date().toLocaleDateString()}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
                  <span style={{ color: "#666" }}>Notice Period</span>
                  <span style={{ fontWeight: "bold", color: "#333" }}>30 Days</span>
                </div>
              </div>

              <button
                onClick={handleBookNow}
                onMouseEnter={(e) => e.target.style.transform = "scale(1.02)"}
                onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                style={{
                  width: "100%",
                  padding: "16px",
                  background: "linear-gradient(135deg, #ff385c, #e61e4d)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "transform 0.2s ease",
                  boxShadow: "0 5px 15px rgba(255, 56, 92, 0.4)"
                }}
              >
                Book Now
              </button>

              <p style={{ textAlign: "center", marginTop: "15px", fontSize: "0.9rem", color: "#888" }}>
                No payment required today.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PgDetails;
