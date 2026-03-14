import React from 'react';

const MovieCard = ({ movie, onToggleFavorite, isFavorite, onViewDetails }) => {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-lg">
      {/* Poster */}
      <img
        className="h-96 w-full object-cover duration-300 group-hover:scale-110"
        src={posterUrl}
        alt={movie.title}
      />
      {/* Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 p-4 text-center opacity-0 duration-300 group-hover:opacity-100">
        <h2 className="mb-2 text-xl font-bold text-white">{movie.title}</h2>
        <p className="mb-4 text-gray-300">
          {movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}
        </p>
        <div className="flex gap-2">
          <button
            className="btn btn-sm btn-primary"
            onClick={() => onViewDetails(movie.id)}
          >
            Details
          </button>
          <button
            onClick={() => onToggleFavorite(movie)}
            className={`btn btn-sm ${
              isFavorite ? 'btn-error' : 'btn-secondary'
            }`}
          >
            {isFavorite ? 'Remove' : 'Favorite'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
