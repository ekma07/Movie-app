import React, { useState } from "react";

function AddMovie({ addMovie }) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && rating) {
      addMovie({ title, rating: parseFloat(rating) });
      setTitle("");
      setRating("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex gap-2 justify-content-center mb-4">
      <input
        type="text"
        placeholder="Movie Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="form-control"
        style={{ maxWidth: "200px" }}
      />
      <input
        type="number"
        placeholder="Rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        step="0.1"
        className="form-control"
        style={{ maxWidth: "100px" }}
      />
      <button type="submit" className="btn btn-primary">Add Movie</button>
    </form>
  );
}

export default AddMovie;
