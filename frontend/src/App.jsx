import { useState, useEffect } from "react";

const MEMBER_ID = 1;

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    fetch("http://localhost:8000/api/books/")
      .then((res) => {
        if (!res.ok) throw new Error("Server replied " + res.status);
        return res.json();
      })
      .then((data) => {
        setBooks(data.books);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load books. Is Django running?");
        setLoading(false);
      });
  }, [refresh]);

  function borrowBook(bookId) {
    fetch("http://localhost:8000/api/borrow/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ member_id: MEMBER_ID, book_id: bookId }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
        setRefresh(refresh + 1);
      })
      .catch(() => setMessage("Could not borrow. Is Django running?"));
  }

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Ouidah Reads</h1>
      {message && <p>{message}</p>}
      {books.map((book) => (
        <div key={book.id}>
          <h2>{book.title}</h2>
          <p>{book.author}</p>
          <p>{book.available ? "Available" : "On loan"}</p>
          {book.available && (
            <button onClick={() => borrowBook(book.id)}>Borrow</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;