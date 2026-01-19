import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${encodeURIComponent(movie.title)}`}>
      <div className="bg-white shadow-lg rounded-lg overflow-hidden w-64 m-4 transform hover:scale-105 transition-transform duration-300 cursor-pointer">
        <img
          src={movie.posterURL}
          alt={movie.title}
          className="w-full h-80 object-cover"
        />
        <div className="p-4">
          <h3 className="text-xl font-bold text-gray-800">{movie.title}</h3>
          <p className="text-gray-600 mt-2 text-sm">{movie.description}</p>
          <p className="text-yellow-500 mt-2 font-semibold">⭐ {movie.rating}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
