import React, { useState } from "react";
import MovieList from "./Components/MovieList";
import AddMovie from "./Components/AddMovie";
import Filter from "./Components/Filter";
import "bootstrap/dist/css/bootstrap.min.css";
import { films } from "./films.jsx";

function App() {
  const [movies, setMovies] = useState(films);

  const addMovie = (movie) => {
    setMovies([...movies, { ...movie, id: movies.length + 1 }]);
  };

  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Movie App</h1>
      <Filter setSearch={setSearch} />
      <MovieList movies={filteredMovies} />
      <AddMovie addMovie={addMovie} />
    </div>
  );
}

export default App;
