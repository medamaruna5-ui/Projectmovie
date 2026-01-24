import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { axiosCreate } from "../axios";    
import "../Index.css";                    

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [credits, setCredits] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);

        const [movieRes, creditsRes, videosRes] = await Promise.all([
          axiosCreate.get(`movie/${id}`),
          axiosCreate.get(`movie/${id}/credits`),
          axiosCreate.get(`movie/${id}/videos`),
        ]);

        setMovie(movieRes.data);
        setCredits(creditsRes.data);

        const trailer = videosRes.data.results.find(
          (v) => v.site === "YouTube" && v.type === "Trailer"
        );
        if (trailer) setTrailerKey(trailer.key);
      } catch (err) {
        console.error("Details API error:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, [id]);

  if (loading || !movie) {
    return (
      <div className="details-page">
        <p>Loading movie details...</p>
      </div>
    );
  }

  const director =
    credits?.crew?.find((p) => p.job === "Director")?.name || "N/A";

  const actors =
    credits?.cast?.slice(0, 4).map((p) => p.name).join(", ") || "N/A";

  return (
    <div className="details-page">
      <div className="details-left">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w400${movie.poster_path}`
              : "https://via.placeholder.com/400x600?text=No+Image"
          }
          alt={movie.title || movie.name}
        />
      </div>

      <div className="details-right">
        <h1>{movie.title || movie.name}</h1>

        <p>
          <strong>Release Date:</strong> {movie.release_date || "N/A"}
        </p>
        <p>
          <strong>Rating:</strong>{" "}
          {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
        </p>
        <p>
          <strong>Director:</strong> {director}
        </p>
        <p>
          <strong>Actors:</strong> {actors}
        </p>
        <p>
          <strong>Overview:</strong> {movie.overview || "No overview available."}
        </p>

        {trailerKey && (
          <div className="trailer">
            <h2>Trailer</h2>
            <div className="trailer-video">
              <iframe
                src={`https://www.youtube.com/embed/${trailerKey}`}
                title="Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;