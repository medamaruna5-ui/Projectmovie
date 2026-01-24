export const requests = {
  popular: "movie/popular",
  trending: "trending/all/day",
  upComming: "movie/upcoming",
  action: "discover/movie?with_genres=28",
  search: (query) => "search/movie?query=${query}",
  singleMovie: (id) => "movie/${id}"        
};