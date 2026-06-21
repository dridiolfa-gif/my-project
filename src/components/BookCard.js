import React from "react";

function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="book-card">
      <img src={book.coverImage} alt={book.title} />
      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <span className="genre">{book.genre}</span>
        <p className="rating">
          {"⭐".repeat(Math.round(book.rating))} ({book.rating})
        </p>
        {book.year && <p className="year">📅 {book.year}</p>}
        <p className="desc">{book.description}</p>
        <div className="card-buttons">
          <button onClick={() => onEdit(book)}>✏️</button>
          <button onClick={() => onDelete(book._id)} className="delete">
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
