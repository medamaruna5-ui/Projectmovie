import { useState } from "react";
import { Link } from "react-router-dom";
import "../Index.css";   

const Indexinput = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  return (
    <div className="nav">
      <h1 className="logo">MOVIE WEB SITE</h1>

      <div className="nav-left">
        <input
          type="text"
          placeholder="Search movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button onClick={() => onSearch?.(query)}>Search</button>

        <ul className="nav-list">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/">Movies</Link></li>
          <li><Link to="/">Trending</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default Indexinput