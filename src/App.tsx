import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Navbar from "./Components/Navbar";
import Movies from "./Pages/Movies.tsx";
import Shows from "./Pages/Shows.tsx";
import Animes from "./Pages/Animes.tsx";
import MovieDetails from "./Details/MovieDetails.tsx";
import WatchMovie from "./Pages/WatchMovie.tsx";


const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/shows" element={<Shows />} />
        <Route path="/animes" element={<Animes />} />
        <Route path="/movie/:name" element={<MovieDetails />} />
        <Route path="/watch/:name" element={<WatchMovie />} />
      </Routes>
    </>
  );
};

export default App;