import React, { useState, useEffect, useCallback } from "react";
import BookForm from "./components/BookForm";
import BookCard from "./components/BookCard";
import * as api from "./api/bookApi";
import "./App.css";

const genres = [
  "",
  "Novel",
  "Science-Fiction",
  "Fantasy",
  "Thriller",
  "Biography",
  "History",
  "Other",
];

function App() {
  const [books, setBooks] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("");

  const fetchBooks = useCallback(async () => {
    try {
      const { data } = await api.getBooks({ search, genre: genreFilter });
      setBooks(data);
    } catch (err) {
      console.error(err);
    }
  }, [search, genreFilter]);

  const fetchRecommendations = useCallback(async () => {
    try {
      const { data } = await api.getRecommendations();
      setRecommendations(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);
  useEffect(() => {
    fetchRecommendations();
  }, [fetchRecommendations]);

  const handleSubmit = async (book) => {
    try {
      if (editingBook) {
        await api.updateBook(editingBook._id, book);
        setEditingBook(null);
      } else {
        await api.createBook(book);
      }
      fetchBooks();
      fetchRecommendations();
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this book?")) {
      await api.deleteBook(id);
      fetchBooks();
      fetchRecommendations();
    }
  };

  return (
    <div className="app">
      <header>
        <h1>📚 Book Recommendations</h1>
      </header>
      <div className="container">
        <aside>
          <BookForm
            onSubmit={handleSubmit}
            editingBook={editingBook}
            onCancel={() => setEditingBook(null)}
          />
        </aside>
        <main>
          {recommendations.length > 0 && (
            <section className="recommendations">
              <h2>⭐ Our recommendations</h2>
              <div className="book-grid">
                {recommendations.map((b) => (
                  <BookCard
                    key={b._id}
                    book={b}
                    onEdit={setEditingBook}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </section>
          )}
          <section className="filters">
            <input
              type="text"
              placeholder="🔍 Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
            >
              {genres.map((g) => (
                <option key={g} value={g}>
                  {g || "All genres"}
                </option>
              ))}
            </select>
          </section>
          <section>
            <h2>All books ({books.length})</h2>
            <div className="book-grid">
              {books.map((b) => (
                <BookCard
                  key={b._id}
                  book={b}
                  onEdit={setEditingBook}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
