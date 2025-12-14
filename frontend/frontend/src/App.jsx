import { useEffect, useState } from "react";
import { getBooks, createBook, updateBook, deleteBook } from "./api";
import BookForm from "./components/BookForm";
import BookTable from "./components/BookTable";

function App() {
  const [books, setBooks] = useState([]);
  const [editData, setEditData] = useState(null);

  const load = () => {
    getBooks()
      .then((res) => setBooks(res.data))
      .catch(() => setBooks([]));
  };

  useEffect(() => {
    load();
  }, []);

  const submit = (data) => {
    if (data.id) {
      updateBook(data).then(load);
    } else {
      createBook(data).then(load);
    }
    setEditData(null);
  };

  const remove = (id) => {
    deleteBook(id).then(load);
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 40 }}>
      <h1 style={{ textAlign: "center", marginBottom: 30 }}>
        Inventory Buku
      </h1>

      <BookForm onSubmit={submit} initial={editData} />

      <BookTable books={books} onEdit={setEditData} onDelete={remove} />
    </div>
  );
}

export default App;
