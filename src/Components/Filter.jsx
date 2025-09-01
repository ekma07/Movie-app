import React from "react";

function Filter({ setSearch }) {
  return (
    <div className="d-flex justify-content-center mb-4">
      <input
        type="text"
        placeholder="Search movies..."
        onChange={(e) => setSearch(e.target.value)}
        className="form-control"
        style={{ maxWidth: "300px" }}
      />
    </div>
  );
}

export default Filter;
