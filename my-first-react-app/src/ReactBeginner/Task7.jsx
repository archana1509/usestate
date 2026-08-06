import { useState } from "react";

function Movie({ name, rating }) {
  const [movieRating, setMovieRating] = useState(rating);

  function increaseRating() {
    setMovieRating(movieRating + 1);
  }

  function decreaseRating() {
    if (movieRating > 0) {
      setMovieRating(movieRating - 1);
    }
  }

  return (
    <div className="card">
      <h2>{name}</h2>

      <h3>⭐ {movieRating}</h3>

      <button onClick={increaseRating}>➕</button>
      <button onClick={decreaseRating}>➖</button>
    </div>
  );
}

function Task7() {
  const movies = [
    { name: "Leo", rating: 4 },
    { name: "GOAT", rating: 3 },
    { name: "Master", rating: 5 },
  ];

  return (
    <div className="container">
      {movies.map((movie, index) => (
        <Movie
          key={index}
          name={movie.name}
          rating={movie.rating}
        />
      ))}
    </div>
  );
}

export default Task7;