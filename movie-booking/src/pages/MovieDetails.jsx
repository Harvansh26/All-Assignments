import { useParams, useNavigate } from "react-router-dom";
import movies from "../data";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div
      style={{
        backgroundColor: "#f0f4f8",
        minHeight: "100vh",
        padding: "40px",
        textAlign: "center",
        fontFamily: "Poppins, sans-serif"
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          fontWeight: "700",
          color: "#1e293b",
          marginBottom: "30px"
        }}
      >
        {movie.title}
      </h1>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <img
          src={movie.image}
          alt={movie.title}
          style={{
            width: "300px",
            height: "450px",
            objectFit: "cover",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
          }}
        />
      </div>

      <br />

      <button
        onClick={() => navigate(`/book/${movie.id}`)}
        style={{
          marginTop: "30px",
          padding: "12px 25px",
          fontSize: "16px",
          fontWeight: "600",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Book Now
      </button>
    </div>
  );
}

export default MovieDetails;
