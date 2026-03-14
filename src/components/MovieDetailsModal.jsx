import React from 'react';

const MovieDetailsModal = ({
  movie,
  onClose,
  isFavorite,
  onToggleFavorite,
}) => {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <div className="modal modal-open">
      <div className="modal-box bg-base-100 w-full max-w-2xl shadow-xl sm:max-w-3xl">
        <h3 className="mb-4 text-xl font-bold sm:text-2xl">{movie.title}</h3>
        {/* Poster */}
        <img
          src={posterUrl}
          alt={movie.title}
          className="mb-4 max-h-96 w-full rounded-lg object-contain"
        />
        {/* Description */}
        <div className="space-y-2 text-left">
          <p className="leading-relaxed">{movie.overview}</p>
          <p className="font-semibold">
            <span>Release Date</span> {movie.release_date || 'N/A'}
          </p>
          <p className="font-semibold">
            <span>Rating</span> {movie.vote_average || 'N/A'}
          </p>
          <p>
            <span>Genres:</span>{' '}
            {movie.genres ? movie.genres.map((g) => g.name).join(', ') : 'N/A'}
          </p>
        </div>
        {/* Buttons */}
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            onClick={onToggleFavorite}
            className={`btn ${isFavorite ? 'btn-error' : 'btn-secondary'}`}
          >
            {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
          <button className="btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
      {/* Modal Backdrop */}
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  );
};

export default MovieDetailsModal;
