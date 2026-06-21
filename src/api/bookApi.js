import axios from "axios";

const API_URL = "http://localhost:5000/api/books";

export const getBooks = (params) => axios.get(API_URL, { params });
export const getRecommendations = () => axios.get(`${API_URL}/recommendations`);
export const createBook = (book) => axios.post(API_URL, book);
export const updateBook = (id, book) => axios.put(`${API_URL}/${id}`, book);
export const deleteBook = (id) => axios.delete(`${API_URL}/${id}`);
