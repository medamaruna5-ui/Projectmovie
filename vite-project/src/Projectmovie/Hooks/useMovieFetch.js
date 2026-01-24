import { useEffect, useState } from "react";
import { axiosCreate } from "../axios";

const useMoviesFetch = (url) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!url) return;

    const fetchData = async () => {
      try {
        const response = await axiosCreate.get(url);
        setData(response?.data?.results || []);
      } catch (error) {
        console.error("API ERROR:", error.message);
      }
    };

    fetchData();
  }, [url]);

  return { data };
};

export default useMoviesFetch;