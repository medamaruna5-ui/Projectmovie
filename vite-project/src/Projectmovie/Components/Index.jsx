import "../Index.css"; 
import useMovieFetch from "../Hooks/useMovieFetch"
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

const Index = ({ url }) => {
  const { data } = useMovieFetch(url);

  return (
    <div style={{ marginBottom: "30px" }}>
      <Carousel
        autoPlay
        infiniteLoop
        interval={1000}
        showThumbs={false}
        showStatus={false}
        swipeable
      >
        {data.slice(0, 5).map((item) => (
          <div key={item.id} style={{ height: "500px" }}>
            <img
              src={`https://image.tmdb.org/t/p/original/${item.backdrop_path}`}
              alt={item.title || item.name}
            />

            <div className="legend">
              <h1>{item.title || item.name}</h1>
              <p>{item.overview?.slice(0, 120)}...</p>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Index;