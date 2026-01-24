
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import { requests } from "./Projectmovie/Request";
import Home from "./Projectmovie/Home";
import Navbar from "./Projectmovie/Navbar/Indexinput";
import Banner from "./Projectmovie/Components/Index";            
import MovieDetails from "./Projectmovie/Pages/MovieDetails";


const App = () => {
  const [searchUrl, setSearchUrl] = useState(null);

  return (
    <Router>
    
      <Navbar onSearch={(query) => setSearchUrl(requests.search(query))} />

      <Routes>
        <Route
          path="/"
          element={
            <>
            
              <Banner url={searchUrl || requests.popular} />

              <div className="container">
                {searchUrl ? (
                  <Home url={searchUrl} title="Search Results" />
                ) : (
                  <>
                    <Home url={requests.popular} title="Popular" />
                    <Home url={requests.trending} title="Trending" />
                    <Home url={requests.upComming} title="Upcoming" />
                    <Home url={requests.action} title="Action" />
                  </>
                )}
              </div>
            </>
          }
        />

        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
};

export default App;
