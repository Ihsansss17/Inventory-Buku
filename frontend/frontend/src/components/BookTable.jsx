export default function BookTable({ books, onEdit, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Judul</th>
          <th>Penulis</th>
          <th>Penerbit</th>
          <th>Tahun</th>
          <th>Stok</th>
          <th>Aksi</th>
        </tr>
      </thead>

      <tbody>
        {books.map((b) => (
          <tr key={b.id}>
            <td>{b.id}</td>
            <td>{b.title}</td>
            <td>{b.author}</td>
            <td>{b.publisher}</td>
            <td>{b.year}</td>
            <td>{b.stock}</td>
            <td>
              <button className="action-btn edit-btn" onClick={() => onEdit(b)}>
                Edit
              </button>
              <button
                className="action-btn delete-btn"
                onClick={() => onDelete(b.id)}
                style={{ marginLeft: "6px" }}
              >
                Hapus
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
