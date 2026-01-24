import axios from "axios";

export const axiosCreate = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  params: {
    api_key: "fc9e86943efcc388a97a6c6275296ace", 
  },
});