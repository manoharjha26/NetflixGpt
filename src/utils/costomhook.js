import { useDispatch } from "react-redux";
import { useEffect} from "react";
import { addMovies,addOfPopuler ,addupcomingMovies} from "../utils/MovieSlice";
import { API_OPTION } from "./contact";

export const useNowPlayingMovies = () => {
  // const [moviesList, setMoviesList] = useState([]);
  const dispatch = useDispatch();

  const getNowPlayingMovies = async () => {
    try {
      const response = await fetch(
        "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
        API_OPTION
      );
      const data = await response.json();
        
       

      dispatch(addMovies(data.results)); // send to Redux
        // keep local state too
    } catch (error) {
      console.error("Error fetching movies", error);
    }
  };

  useEffect(() => {
    getNowPlayingMovies();
  },[]);

  // ✅ return state (not JSX)
  return getNowPlayingMovies;
};
export const useNowPopularMovies = () => {
  // const [moviesList, setMoviesList] = useState([]);
  const dispatch = useDispatch();

  const getPopulareMovies = async () => {
    try {
      const response = await fetch("https://api.themoviedb.org/3/movie/top_rated?language=en-IN&page=1&region=India",
        API_OPTION
      );
      const data = await response.json();
      
      //--url 'https://api.themoviedb.org/3/movie/upcoming?language=en-IN&page=1' \
      //https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-IN&page=1&sort_by=popularity.desc&with_release_type=2|3&release_date.gte=2025-09-10&release_date.lte=2025-09-24
      //     https://api.themoviedb.org/3/movie/changes?end_date=%222025-09-15%22&page=2&start_date=%222025-09-02%22
      //USE KARNAM HAI "",

      dispatch(addOfPopuler(data?.results)); // send to Redux
        // keep local state too
    } catch (error) {
      console.error("Error fetching movies", error);
    }
  };

  useEffect(() => {
    getPopulareMovies();
  },[]);

  // ✅ return state (not JSX)
  return getPopulareMovies ;
};
export const  UpcomingMovies = () => {
   const dispatch= useDispatch();
  const getUpComingMovies = async () => {
    try {
      const response = await fetch(
        "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-IN&page=1&sort_by=popularity.desc&with_release_type=2|3&release_date.gte=2025-09-10&release_date.lte=2025-09-24",
        API_OPTION
      );
      const data = await response.json();
          dispatch(addupcomingMovies(data.results)); // send to Redux
        // keep local state too
    } catch (error) {
      console.error("Error fetching movies", error);
    }
  }
    useEffect(() => {
   getUpComingMovies()
  },[]);

  // ✅ return state (not JSX)
  return  getUpComingMovies;
};
// utils/langData.js
export const langData = [
  { code: "en", search: "which movies would you like to watch", language: "English" },
  { code: "hi", search: "आप कौन सी फिल्म देखना चाहते हैं", language: "Hindi" },
  { code: "es", search: "qué película te gustaría ver", language: "Spanish" },
];

