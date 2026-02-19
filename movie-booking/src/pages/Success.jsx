import { useLocation, useNavigate } from "react-router-dom";

function Success() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state;

  if (!booking) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>No Booking Found</h2>
        <button onClick={() => navigate("/")}>
          Go Back Home
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ color: "green" }}>🎉 Seat Booked Successfully!</h1>

      <div style={{
        marginTop: "20px",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        maxWidth: "400px"
      }}>
        <p><strong>Booking ID:</strong> {booking.bookingId}</p>
        <p><strong>Movie:</strong> {booking.movieTitle}</p>
        <p><strong>Name:</strong> {booking.name}</p>
        <p><strong>Email:</strong> {booking.email}</p>
        <p><strong>Mobile:</strong> {booking.mobile}</p>
      </div>

      <br />

      <button
        onClick={() => navigate("/")}
        style={{
          padding: "10px 20px",
          backgroundColor: "#1e3a8a",
          color: "white",
          border: "none",
          borderRadius: "5px"
        }}
      >
        Back to Home
      </button>
    </div>
  );
}

export default Success;


