import axios from "axios";

const API = "http://localhost/inventory-react-php/backend/index.php";

export const getBooks = () => axios.get(API);

export const createBook = (data) =>
  axios.post(API, data, {
    headers: { "Content-Type": "application/json" },
  });

export const updateBook = (data) =>
  axios.put(API, data, {
    headers: { "Content-Type": "application/json" },
  });

export const deleteBook = (id) =>
  axios.delete(API, {
    data: { id },
    headers: { "Content-Type": "application/json" },
  });
