import React, { useState, useEffect } from 'react';
import { searchMovies } from '../services/omdb';
import { Link } from 'react-router-dom';

function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [type, setType] = useState('');

  const handleSearch = async () => {
    try {
      const response = await searchMovies(query, page, type);
      const data = response.data;
      if (data.Response === 'True') {
        setResults(data.Search);
        setError('');
      } else {
        setResults([]);
        setError(data.Error);
      }
    } catch (err) {
      console.error('API error:', err);
      setError('Something went wrong. Please try again.');
    }
  };

  useEffect(() => {
    if (query) {
      handleSearch();
    }
  }, [page, type]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">Search Movies</h1>

      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className="border p-2 w-full md:w-2/3"
          placeholder="Enter movie title..."
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-2 rounded w-full md:w-1/3"
        >
          <option value="">All</option>
          <option value="movie">Movie</option>
          <option value="series">Series</option>
          <option value="episode">Episode</option>
        </select>

        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {results.map((movie) => (
          <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID}>
            <div className="border p-2 rounded hover:shadow-lg transition">
              <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                alt={movie.Title}
                className="w-full h-64 object-cover"
              />
              <h2 className="text-lg font-semibold mt-2">{movie.Title}</h2>
              <p>{movie.Year}</p>
            </div>
          </Link>
        ))}
      </div>

      {results.length > 0 && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            className="bg-gray-300 px-4 py-2 rounded"
            disabled={page === 1}
          >
            Previous
          </button>
          <span className="px-4 py-2 font-semibold">Page {page}</span>
          <button
            onClick={() => setPage((prev) => prev + 1)}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Search;