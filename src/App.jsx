import React, { useState } from "react";
import { FaSearch, FaUser, FaCalendarAlt, FaBookOpen } from "react-icons/fa";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await res.json();

      if (data.docs.length === 0) {
        setError("No books found. Try another title.");
      } else {
        setBooks(data.docs.slice(0, 12)); // limit to 12 results
      }
    } catch (err) {
      setError("Failed to fetch data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 flex flex-col">
      {/* Header */}
      <header className="bg-blue-700 text-white py-6 shadow-md">
        <h1 className="text-4xl font-bold text-center flex items-center justify-center gap-3">
          <FaBookOpen /> Book Finder
        </h1>
        <p className="text-center mt-2 text-blue-100">
          Search and explore books powered by Open Library
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-6">
        {/* Search Bar */}
        <div className="flex justify-center mb-8">
          <input
            type="text"
            placeholder="Enter book title..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border p-3 rounded-l-lg w-72 md:w-96 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            onClick={searchBooks}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-r-lg flex items-center gap-2"
          >
            <FaSearch /> Search
          </button>
        </div>

        {/* Loading */}
        {loading && <p className="text-center text-lg">🔄 Loading...</p>}

        {/* Error */}
        {error && <p className="text-center text-red-500 text-lg">{error}</p>}

        {/* Results */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {books.map((book, idx) => {
            const coverId = book.cover_i;
            const coverUrl = coverId
              ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
              : "https://via.placeholder.com/200x300?text=No+Cover";

            return (
              <div
                key={idx}
                className="bg-white shadow-lg rounded-xl p-5 flex flex-col items-center hover:shadow-2xl transition duration-300"
              >
                <img
                  src={coverUrl}
                  alt={book.title}
                  className="w-36 h-52 object-cover mb-4 rounded-md"
                />
                <h2 className="font-semibold text-lg text-center mb-2">
                  {book.title}
                </h2>
                <p className="text-sm text-gray-700 flex items-center gap-2">
                  <FaUser className="text-blue-600" />
                  {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
                </p>
                <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                  <FaCalendarAlt className="text-blue-600" />
                  {book.first_publish_year || "N/A"}
                </p>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 text-center py-4 text-sm">
        Built with ❤️ using React + Open Library API
      </footer>
    </div>
  );
}
