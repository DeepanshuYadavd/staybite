import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const AdminDashboard = () => {
    const [searchParams] = useSearchParams();
    const activeTab = searchParams.get("tab") || "bookings";

    const [bookings, setBookings] = useState([]);
    const [pgs, setPgs] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(false);

    // Form States
    const [pgForm, setPgForm] = useState({ name: "", city: "", rent: "", type: "", image: "", description: "" });
    const [roomForm, setRoomForm] = useState({ name: "", price: "", image: "", type: "" });
    const [foodForm, setFoodForm] = useState({ name: "", price: "", image: "", type: "Veg", category: "Lunch" });

    useEffect(() => {
        if (activeTab === "bookings") fetchBookings();
        if (activeTab === "pg") fetchPGs();
        if (activeTab === "room") fetchRooms();
        if (activeTab === "food") fetchFoods();
    }, [activeTab]);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem("token");
            const response = await axios.get("http://localhost:3000/api/bookings", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setBookings(response.data);
        } catch (error) {
            toast.error("Failed to fetch bookings");
        } finally {
            setLoading(false);
        }
    };

    const fetchPGs = async () => {
        try {
            const response = await axios.get("http://localhost:3000/api/pgs");
            setPgs(response.data);
        } catch (error) {
            console.error("Error fetching PGs", error);
        }
    };

    const fetchRooms = async () => {
        try {
            const response = await axios.get("http://localhost:3000/api/rooms");
            setRooms(response.data);
        } catch (error) {
            console.error("Error fetching Rooms", error);
        }
    };

    const fetchFoods = async () => {
        try {
            const response = await axios.get("http://localhost:3000/api/food");
            setFoods(response.data);
        } catch (error) {
            console.error("Error fetching Food", error);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const token = localStorage.getItem("token");
            await axios.put(`http://localhost:3000/api/bookings/${id}`, { status }, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success(`Booking ${status}`);
            fetchBookings();
        } catch (error) {
            toast.error("Error updating status");
        }
    };

    const handleDelete = async (id, type) => {
        if (!window.confirm("Are you sure you want to delete this item?")) return;
        try {
            const token = localStorage.getItem("token");
            await axios.delete(`http://localhost:3000/api/${type}/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Item deleted successfully");
            if (type === "pgs") fetchPGs();
            if (type === "rooms") fetchRooms();
            if (type === "food") fetchFoods();
        } catch (error) {
            toast.error("Error deleting item");
        }
    };

    const handleAddPG = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:3000/api/pgs", pgForm, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("PG Added Successfully");
            setPgForm({ name: "", city: "", rent: "", type: "", image: "", description: "" });
            fetchPGs();
        } catch (error) {
            toast.error("Error adding PG");
        }
    };

    const handleAddRoom = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:3000/api/rooms", roomForm, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Room Added Successfully");
            setRoomForm({ name: "", price: "", image: "", type: "" });
            fetchRooms();
        } catch (error) {
            toast.error("Error adding Room");
        }
    };

    const handleAddFood = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:3000/api/food", foodForm, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Food Added Successfully");
            setFoodForm({ name: "", price: "", image: "", type: "Veg", category: "Lunch" });
            fetchFoods();
        } catch (error) {
            toast.error("Error adding Food");
        }
    };

    return (
        <div style={{ minHeight: "100vh", background: "#f5f7fa", paddingTop: "100px", paddingBottom: "50px", display: "flex", justifyContent: "center" }}>
            <div style={{ maxWidth: "1200px", width: "95%" }}>
                <div style={{ background: "white", padding: "30px", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                    <h1 style={{ marginBottom: "30px", color: "#1a1a1a", borderBottom: "2px solid #f0f0f0", paddingBottom: "10px" }}>Admin Dashboard</h1>

                    {/* Content Area */}
                    <div>

                        {/* TAB: BOOKINGS */}
                        {activeTab === "bookings" && (
                            <div>
                                <h2 style={{ marginBottom: "20px", color: "#ff385c" }}>Recent Bookings</h2>
                                {loading ? <p>Loading...</p> : (
                                    <div style={{ overflowX: "auto" }}>
                                        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px" }}>
                                            <thead>
                                                <tr style={{ background: "#f8f9fa", color: "#333", textAlign: "left" }}>
                                                    <th style={{ padding: "15px", borderRadius: "8px 0 0 8px" }}>User</th>
                                                    <th style={{ padding: "15px" }}>Type</th>
                                                    <th style={{ padding: "15px" }}>Item</th>
                                                    <th style={{ padding: "15px" }}>Amount</th>
                                                    <th style={{ padding: "15px" }}>Status</th>
                                                    <th style={{ padding: "15px", borderRadius: "0 8px 8px 0" }}>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {bookings.map((b) => (
                                                    <tr key={b._id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                                                        <td style={{ padding: "15px" }}>
                                                            <div style={{ fontWeight: "600" }}>{b.user?.fullName}</div>
                                                            <div style={{ fontSize: "12px", color: "#888" }}>{b.user?.email}</div>
                                                        </td>
                                                        <td style={{ padding: "15px" }}>{b.bookingType}</td>
                                                        <td style={{ padding: "15px" }}>{b.pg?.name || b.room?.name || b.food?.name}</td>
                                                        <td style={{ padding: "15px" }}>₹{b.amount}</td>
                                                        <td style={{ padding: "15px" }}>
                                                            <span style={{
                                                                fontWeight: "600",
                                                                padding: "4px 10px",
                                                                borderRadius: "20px",
                                                                fontSize: "12px",
                                                                color: b.status === "CONFIRMED" ? "#0f5132" : b.status === "PENDING" ? "#664d03" : "#842029",
                                                                background: b.status === "CONFIRMED" ? "#d1e7dd" : b.status === "PENDING" ? "#fff3cd" : "#f8d7da"
                                                            }}>
                                                                {b.status}
                                                            </span>
                                                        </td>
                                                        <td style={{ padding: "15px" }}>
                                                            {b.status === "PENDING" && (
                                                                <div style={{ display: "flex", gap: "8px" }}>
                                                                    <button onClick={() => handleUpdateStatus(b._id, "CONFIRMED")} style={{ padding: "6px 12px", background: "#198754", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}>Accept</button>
                                                                    <button onClick={() => handleUpdateStatus(b._id, "CANCELLED")} style={{ padding: "6px 12px", background: "#dc3545", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}>Reject</button>
                                                                </div>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB: ADD PG */}
                        {activeTab === "pg" && (
                            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
                                {/* Form Section */}
                                <div style={{ maxWidth: "800px", margin: "0 auto", width: "100%" }}>
                                    <h2 style={{ marginBottom: "20px", color: "#ff385c", textAlign: "center" }}>Add New PG</h2>
                                    <form onSubmit={handleAddPG} className="contact-form" style={{ background: "#f9f9f9", padding: "20px", borderRadius: "12px" }}>
                                        <input placeholder="PG Name" value={pgForm.name} onChange={(e) => setPgForm({ ...pgForm, name: e.target.value })} required />
                                        <div style={{ display: "flex", gap: "10px" }}>
                                            <input placeholder="City" value={pgForm.city} onChange={(e) => setPgForm({ ...pgForm, city: e.target.value })} required style={{ flex: 1 }} />
                                            <input placeholder="Rent" value={pgForm.rent} onChange={(e) => setPgForm({ ...pgForm, rent: e.target.value })} required style={{ flex: 1 }} />
                                        </div>
                                        <select value={pgForm.type} onChange={(e) => setPgForm({ ...pgForm, type: e.target.value })} required style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #ddd" }}>
                                            <option value="">Select Type</option>
                                            <option value="Boys">Boys</option>
                                            <option value="Girls">Girls</option>
                                            <option value="Co-Living">Co-Living</option>
                                        </select>
                                        <input placeholder="Image URL/Path" value={pgForm.image} onChange={(e) => setPgForm({ ...pgForm, image: e.target.value })} required />
                                        <textarea placeholder="Description" value={pgForm.description} onChange={(e) => setPgForm({ ...pgForm, description: e.target.value })} rows="4" style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #ddd" }} />
                                        <button type="submit" style={{ padding: "12px", background: "#ff385c", color: "white", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", width: "100%", marginTop: "10px" }}>Add PG</button>
                                    </form>
                                </div>

                                {/* List Section */}
                                <div>
                                    <h2 style={{ marginBottom: "20px", color: "#333", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>Existing PGs</h2>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
                                        {pgs.map((pg) => (
                                            <div key={pg._id} style={{ background: "white", borderRadius: "12px", overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,0.08)", border: "1px solid #eee", transition: "transform 0.2s" }}>
                                                <div style={{ position: "relative", height: "180px" }}>
                                                    <img
                                                        src={pg.image}
                                                        onError={(e) => e.target.src = "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"}
                                                        alt={pg.name}
                                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                    />
                                                    <span style={{ position: "absolute", top: "10px", right: "10px", background: "rgba(0,0,0,0.7)", color: "white", padding: "4px 8px", borderRadius: "4px", fontSize: "0.8rem" }}>{pg.type}</span>
                                                </div>
                                                <div style={{ padding: "15px" }}>
                                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "10px" }}>
                                                        <h3 style={{ margin: 0, fontSize: "1.1rem", color: "#333" }}>{pg.name}</h3>
                                                        <button onClick={() => handleDelete(pg._id, "pgs")} style={{ color: "#dc3545", background: "none", border: "none", cursor: "pointer", padding: "4px" }} title="Delete">
                                                            🗑️
                                                        </button>
                                                    </div>
                                                    <p style={{ margin: "0 0 5px", color: "#666", fontSize: "0.9rem" }}>📍 {pg.city}</p>
                                                    <p style={{ margin: 0, color: "#ff385c", fontWeight: "bold", fontSize: "1.1rem" }}>₹{pg.rent}<span style={{ fontSize: "0.8rem", color: "#999", fontWeight: "normal" }}>/month</span></p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB: ADD ROOM */}
                        {activeTab === "room" && (
                            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
                                <div style={{ maxWidth: "800px", margin: "0 auto", width: "100%" }}>
                                    <h2 style={{ marginBottom: "20px", color: "#ff385c", textAlign: "center" }}>Add New Room</h2>
                                    <form onSubmit={handleAddRoom} className="contact-form" style={{ background: "#f9f9f9", padding: "20px", borderRadius: "12px" }}>
                                        <input placeholder="Room Name" value={roomForm.name} onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })} required />
                                        <div style={{ display: "flex", gap: "10px" }}>
                                            <input placeholder="Price" value={roomForm.price} onChange={(e) => setRoomForm({ ...roomForm, price: e.target.value })} required style={{ flex: 1 }} />
                                            <select value={roomForm.type} onChange={(e) => setRoomForm({ ...roomForm, type: e.target.value })} style={{ flex: 1, padding: "0.8rem", borderRadius: "8px", border: "1px solid #ddd" }}>
                                                <option value="">Select Configuration</option>
                                                <option value="Single">Single</option>
                                                <option value="Double">Double</option>
                                                <option value="Triple">Triple</option>
                                            </select>
                                        </div>
                                        <input placeholder="Image URL" value={roomForm.image} onChange={(e) => setRoomForm({ ...roomForm, image: e.target.value })} required />
                                        <button type="submit" style={{ padding: "12px", background: "#ff385c", color: "white", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", width: "100%", marginTop: "10px" }}>Add Room</button>
                                    </form>
                                </div>

                                <div>
                                    <h2 style={{ marginBottom: "20px", color: "#333", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>Existing Rooms</h2>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
                                        {rooms.map((room) => (
                                            <div key={room._id} style={{ background: "white", borderRadius: "12px", overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,0.08)", border: "1px solid #eee" }}>
                                                <div style={{ position: "relative", height: "180px" }}>
                                                    <img
                                                        src={room.image}
                                                        onError={(e) => e.target.src = "https://images.unsplash.com/photo-1522771753033-6a586611c74e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"}
                                                        alt={room.name}
                                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                    />
                                                    <span style={{ position: "absolute", top: "10px", right: "10px", background: "rgba(0,0,0,0.7)", color: "white", padding: "4px 8px", borderRadius: "4px", fontSize: "0.8rem" }}>{room.type}</span>
                                                </div>
                                                <div style={{ padding: "15px" }}>
                                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "10px" }}>
                                                        <h3 style={{ margin: 0, fontSize: "1.1rem", color: "#333" }}>{room.name}</h3>
                                                        <button onClick={() => handleDelete(room._id, "rooms")} style={{ color: "#dc3545", background: "none", border: "none", cursor: "pointer", padding: "4px" }} title="Delete">
                                                            🗑️
                                                        </button>
                                                    </div>
                                                    <p style={{ margin: 0, color: "#ff385c", fontWeight: "bold", fontSize: "1.1rem" }}>₹{room.price}<span style={{ fontSize: "0.8rem", color: "#999", fontWeight: "normal" }}>/night</span></p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB: ADD FOOD */}
                        {activeTab === "food" && (
                            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
                                <div style={{ maxWidth: "800px", margin: "0 auto", width: "100%" }}>
                                    <h2 style={{ marginBottom: "20px", color: "#ff385c", textAlign: "center" }}>Add Food Item</h2>
                                    <form onSubmit={handleAddFood} className="contact-form" style={{ background: "#f9f9f9", padding: "20px", borderRadius: "12px" }}>
                                        <input placeholder="Item Name" value={foodForm.name} onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })} required />
                                        <div style={{ display: "flex", gap: "10px" }}>
                                            <input type="number" placeholder="Price" value={foodForm.price} onChange={(e) => setFoodForm({ ...foodForm, price: e.target.value })} required style={{ flex: 1 }} />
                                            <select value={foodForm.type} onChange={(e) => setFoodForm({ ...foodForm, type: e.target.value })} required style={{ flex: 1, padding: "0.8rem", borderRadius: "8px", border: "1px solid #ddd" }}>
                                                <option value="Veg">Veg</option>
                                                <option value="Non-Veg">Non-Veg</option>
                                            </select>
                                        </div>
                                        <select value={foodForm.category} onChange={(e) => setFoodForm({ ...foodForm, category: e.target.value })} required style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #ddd" }}>
                                            <option value="Breakfast">Breakfast</option>
                                            <option value="Lunch">Lunch</option>
                                            <option value="Dinner">Dinner</option>
                                            <option value="Snacks">Snacks</option>
                                            <option value="Beverages">Beverages</option>
                                        </select>
                                        <input placeholder="Image URL" value={foodForm.image} onChange={(e) => setFoodForm({ ...foodForm, image: e.target.value })} required />
                                        <button type="submit" style={{ padding: "12px", background: "#ff385c", color: "white", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", width: "100%", marginTop: "10px" }}>Add Food</button>
                                    </form>
                                </div>

                                <div>
                                    <h2 style={{ marginBottom: "20px", color: "#333", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>Existing Food Items</h2>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
                                        {foods.map((item) => (
                                            <div key={item._id} style={{ background: "white", borderRadius: "12px", overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,0.08)", border: "1px solid #eee" }}>
                                                <div style={{ position: "relative", height: "180px" }}>
                                                    <img
                                                        src={item.image}
                                                        onError={(e) => e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"}
                                                        alt={item.name}
                                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                    />
                                                    <span style={{ position: "absolute", top: "10px", right: "10px", background: item.type === "Veg" ? "#198754" : "#dc3545", color: "white", padding: "4px 8px", borderRadius: "4px", fontSize: "0.8rem" }}>{item.type}</span>
                                                </div>
                                                <div style={{ padding: "15px" }}>
                                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "10px" }}>
                                                        <h3 style={{ margin: 0, fontSize: "1.1rem", color: "#333" }}>{item.name}</h3>
                                                        <button onClick={() => handleDelete(item._id, "food")} style={{ color: "#dc3545", background: "none", border: "none", cursor: "pointer", padding: "4px" }} title="Delete">
                                                            🗑️
                                                        </button>
                                                    </div>
                                                    <p style={{ margin: "0 0 5px", color: "#666", fontSize: "0.9rem" }}>🍽️ {item.category}</p>
                                                    <p style={{ margin: 0, color: "#ff385c", fontWeight: "bold", fontSize: "1.1rem" }}>₹{item.price}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
