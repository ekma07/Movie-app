import React from "react";

function MovieCard({ movie }) {
  return (
    <div className="card mb-3" style={{ width: "18rem" }}>
      <img
        src={movie.posterURL}
        className="card-img-top"
        alt={movie.title}
        style={{ height: "350px", objectFit: "cover" }}
      />
      <div className="card-body">
        <h5 className="card-title">{movie.title}</h5>
        <p className="card-text">{movie.description}</p>
        <p className="card-text">
          <small className="text-muted">Rating: {movie.rating}</small>
        </p>
      </div>
    </div>
  );
}

export default MovieCard;
