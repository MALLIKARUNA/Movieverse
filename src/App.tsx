import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Navbar from "./Components/Navbar";
import Movies from "./Pages/Movies.tsx";
import Shows from "./Pages/Shows.tsx";
import Animes from "./Pages/Animes.tsx";


const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/shows" element={<Shows />} />
        <Route path="/animes" element={<Animes />} />
      </Routes>
    </>
  );
};

export default App;