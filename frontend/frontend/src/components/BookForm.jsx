import { useState, useEffect } from "react";

export default function BookForm({ onSubmit, initial }) {
  const emptyForm = {
    id: "",
    title: "",
    author: "",
    publisher: "",
    year: "",
    stock: "",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initial) {
      setForm(initial);
    } else {
      setForm(emptyForm);
    }
  }, [initial]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (
      !form.title ||
      !form.author ||
      !form.publisher ||
      !form.year ||
      !form.stock
    ) {
      alert("Semua field wajib diisi");
      return;
    }

    onSubmit(form);
    setForm(emptyForm);
  };

  return (
    <div className="form">
      <input
        name="title"
        placeholder="Judul"
        value={form.title}
        onChange={handleChange}
      />
      <input
        name="author"
        placeholder="Penulis"
        value={form.author}
        onChange={handleChange}
      />
      <input
        name="publisher"
        placeholder="Penerbit"
        value={form.publisher}
        onChange={handleChange}
      />
      <input
        name="year"
        type="number"
        placeholder="Tahun"
        value={form.year}
        onChange={handleChange}
      />
      <input
        name="stock"
        type="number"
        placeholder="Stok"
        value={form.stock}
        onChange={handleChange}
      />

      <button type="button" onClick={handleSubmit}>
        {form.id ? "Update Buku" : "Tambah Buku"}
      </button>
    </div>
  );
}
