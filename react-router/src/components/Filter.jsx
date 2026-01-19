import React from "react";

const Filter = ({ setTitleFilter, setRatingFilter }) => {
  return (
    <div className="flex justify-center gap-4 my-6">
      <input
        type="text"
        placeholder="Search by title..."
        onChange={(e) => setTitleFilter(e.target.value)}
        className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="number"
        placeholder="Min rating"
        min="0"
        max="5"
        onChange={(e) => setRatingFilter(Number(e.target.value))}
        className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
};

export default Filter;
