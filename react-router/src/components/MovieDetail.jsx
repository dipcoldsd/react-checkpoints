import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const MovieDetail = ({ movies }) => {
  const { title } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.title === decodeURIComponent(title));

  if (!movie) return <p className="text-center mt-10 text-gray-500">Movie not found!</p>;

  return (
    <div className="max-w-3xl mx-auto mt-8 bg-white shadow-lg rounded-lg p-6">
      <button
        onClick={() => navigate("/")}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition mb-4"
      >
        ← Back to Home
      </button>
      <h2 className="text-3xl font-bold text-gray-800 mb-4">{movie.title}</h2>
      <p className="text-gray-700 mb-4">{movie.description}</p>
      <div className="aspect-w-16 aspect-h-9">
        <iframe
          className="w-full h-96 rounded"
          src={movie.trailerLink}
          title={movie.title}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default MovieDetail;
