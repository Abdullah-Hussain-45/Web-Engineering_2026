import { useState, useEffect } from "react";

export default function DebouncedSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If input is empty, clear results and skip API call
    if (!searchTerm.trim()) {
      setResults([]);
      setError(null);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    // Debounce: wait 500ms after the user stops typing
    const timerId = setTimeout(() => {
      // Using Open Library public search API (no API key needed)
      fetch(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}&limit=10`,
        { signal: controller.signal }
      )
        .then((res) => {
          if (!res.ok) throw new Error(`Request failed (${res.status})`);
          return res.json();
        })
        .then((data) => {
          setResults(data.docs || []);
        })
        .catch((err) => {
          if (err.name !== "AbortError") {
            setError(err.message);
          }
        })
        .finally(() => {
          setIsLoading(false);
        });
    }, 500);

    // Cleanup function: cancels previous timer and in-flight fetch on re-run/unmount
    return () => {
      clearTimeout(timerId);
      controller.abort();
    };
  }, [searchTerm]);

  return (
    <div>
      <h3>Book / Public API Search (Debounced)</h3>
      <input
        type="search"
        placeholder="Type to search books (e.g., Dune, Harry Potter)..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "8px", width: "100%", maxWidth: "360px", marginBottom: "12px" }}
      />

      {/* 1. Loading state */}
      {isLoading && <p>Searching...</p>}

      {/* 2. Error state */}
      {!isLoading && error && <p style={{ color: "red" }}>Error: {error}</p>}

      {/* 3. Empty state */}
      {!isLoading && !error && searchTerm.trim() !== "" && results.length === 0 && (
        <p>No results found for "{searchTerm}".</p>
      )}

      {/* 4. List state */}
      {!isLoading && !error && results.length > 0 && (
        <ul>
          {results.map((book) => (
            <li key={book.key}>
              <strong>{book.title}</strong>
              {book.author_name ? ` — ${book.author_name[0]}` : ""}
              {book.first_publish_year ? ` (${book.first_publish_year})` : ""}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}