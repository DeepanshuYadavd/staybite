import React, { useState, useEffect } from "react";

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:3000/api/bookings/my-bookings", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                const data = await response.json();
                setBookings(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching bookings:", error);
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    if (loading) return <h2>Loading Bookings...</h2>;

    return (
        <div style={{ padding: "40px", marginTop: "80px" }}>
            <h1>My Bookings</h1>

            {bookings?.length === 0 ? (
                <p>No bookings found.</p>
            ) : (
                <div style={{ display: "grid", gap: "20px" }}>
                    {bookings?.map((booking) => (
                        <div
                            key={booking._id}
                            style={{
                                border: "1px solid #ccc",
                                padding: "20px",
                                borderRadius: "8px",
                            }}
                        >
                            {booking.bookingType === "PG" ? (
                                <>
                                    <h3>{booking.pg?.name}</h3>
                                    <p>City: {booking.pg?.city}</p>
                                    <p>Amount: ₹{booking.amount}</p>
                                    <p>Status: <strong>{booking.status}</strong></p>
                                </>
                            ) : booking.bookingType === "ROOM" ? (
                                <>
                                    <h3>{booking.room?.name}</h3>
                                    <p>Amount: {booking.room?.price}</p>
                                    <p>Status: <strong>{booking.status}</strong></p>
                                </>
                            ) : (
                                <>
                                    <h3>Order: {booking.food?.name}</h3>
                                    <p>Type: {booking.food?.type}</p>
                                    <p>Amount: ₹{booking.amount}</p>
                                    <p>Status: <strong>{booking.status}</strong></p>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookings;
