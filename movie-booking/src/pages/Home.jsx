import { useNavigate } from "react-router-dom";
import movies from "../data";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#eef2f7",
        minHeight: "100vh",
        fontFamily: "Poppins, sans-serif"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
          fontSize: "36px",
          fontWeight: "700",
          color: "#1e3a8a"   // Dark Blue
        }}
      >
        🎬 Movie Booking
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "30px"
        }}
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => navigate(`/movie/${movie.id}`)}
            style={{
              cursor: "pointer",
              backgroundColor: "white",
              padding: "12px",
              borderRadius: "12px",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              textAlign: "center",
              transition: "transform 0.2s ease"
            }}
          >
            <img
              src={movie.image}
              alt={movie.title}
              style={{
                width: "100%",
                height: "320px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />
            <h3
              style={{
                marginTop: "15px",
                fontWeight: "600",
                color: "#374151"   // Dark Gray
              }}
            >
              {movie.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;

