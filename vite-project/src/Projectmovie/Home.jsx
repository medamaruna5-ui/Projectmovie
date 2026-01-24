import "./Index.css";
import useMoviesFetch from "./Hooks/useMovieFetch";
import { useNavigate } from "react-router-dom";

const Home = ({ url, title }) => {
  const { data } = useMoviesFetch(url);
  const navigate = useNavigate();

  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="card">
        {data.map((item) => {
          const imagePath = item.poster_path || item.backdrop_path;
          if (!imagePath) return null;

          return (
            <img
              key={item.id}
              src={`https://image.tmdb.org/t/p/w300${imagePath}`}
              className="poster"
              alt={item.title || item.name}
              onClick={() => navigate(`/movie/${item.id}`)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Home;