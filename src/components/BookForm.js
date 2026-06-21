import React, { useState, useEffect } from "react";

const initialState = {
  title: "",
  author: "",
  genre: "Novel",
  description: "",
  rating: 0,
  coverImage: "",
  year: "",
};

const genres = [
  "Novel",
  "Science-Fiction",
  "Fantasy",
  "Thriller",
  "Biography",
  "History",
  "Other",
];

function BookForm({ onSubmit, editingBook, onCancel }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingBook) setForm(editingBook);
    else setForm(initialState);
  }, [editingBook]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <h2>{editingBook ? "✏️ Edit" : "➕ Add"} a book</h2>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
      />
      <input
        name="author"
        value={form.author}
        onChange={handleChange}
        placeholder="Author"
        required
      />
      <select name="genre" value={form.genre} onChange={handleChange}>
        {genres.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <input
        name="year"
        type="number"
        value={form.year}
        onChange={handleChange}
        placeholder="Year"
      />
      <input
        name="rating"
        type="number"
        min="0"
        max="5"
        step="0.5"
        value={form.rating}
        onChange={handleChange}
        placeholder="Rating (0-5)"
      />
      <input
        name="coverImage"
        value={form.coverImage}
        onChange={handleChange}
        placeholder="Cover image URL"
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
      />
      <div className="form-buttons">
        <button type="submit">{editingBook ? "Update" : "Add"}</button>
        {editingBook && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default BookForm;
