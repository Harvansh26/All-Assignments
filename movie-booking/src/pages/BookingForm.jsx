import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import movies from "../data";

function BookingForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !mobile) {
      alert("Please fill all fields");
      return;
    }

    const bookingId = "BK" + Math.floor(100000 + Math.random() * 900000);

    navigate("/success", {
      state: {
        bookingId,
        movieTitle: movie.title,
        name,
        email,
        mobile
      }
    });
  };

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Book Tickets for {movie.title}</h2>

      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <div style={{ marginBottom: "15px" }}>
          <label>Name</label><br />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Email</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Mobile</label><br />
          <input
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#1e3a8a",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default BookingForm;


