import { useState, useEffect } from "react";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Class Activity C: Search query state
  const [query, setQuery] = useState("");

  // Practice Activity 2: Favorite IDs state
  const [favorites, setFavorites] = useState([]);

  // Practice Activity 3: Selected User ID & fetched details
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [userDetails, setUserDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  // 1. Fetch all users on mount
  useEffect(() => {
    fetch("https://api.mydummyapi.com/users")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, []);

  // 2. Practice Activity 3: Fetch single user details when selectedUserId changes
  useEffect(() => {
    if (!selectedUserId) return;

    setLoadingDetails(true);
    fetch(`https://api.mydummyapi.com/users/${selectedUserId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load user details");
        return res.json();
      })
      .then((data) => setUserDetails(data))
      .catch((err) => console.error(err))
      .finally(() => setLoadingDetails(false));
  }, [selectedUserId]);

  // Practice Activity 1: Delete user from state
  function handleDelete(id) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    if (selectedUserId === id) {
      setSelectedUserId(null);
      setUserDetails(null);
    }
  }

  // Practice Activity 2: Toggle favorite status
  function handleToggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  }

  // Class Activity C: Derived filtered list
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
  );

  // UI Branch 1: Loading
  if (isLoading) return <p>Loading users...</p>;

  // UI Branch 2: Error
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div>
      {/* Class Activity C: Controlled Search Box */}
      <input
        type="search"
        placeholder="Search users by name or email..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "8px", width: "100%", maxWidth: "320px", marginBottom: "16px" }}
      />

      {/* Practice Activity 3: Selected User Details Panel */}
      {selectedUserId && (
        <div style={{ border: "1px solid #ccc", padding: "12px", marginBottom: "16px" }}>
          <h4>Selected User Details</h4>
          {loadingDetails ? (
            <p>Loading details...</p>
          ) : (
            userDetails && (
              <div>
                <p><strong>Name:</strong> {userDetails.name}</p>
                <p><strong>Email:</strong> {userDetails.email}</p>
                <p><strong>Phone:</strong> {userDetails.phone || "N/A"}</p>
                <p><strong>Address:</strong> {userDetails.address}</p>
                <button type="button" onClick={() => setSelectedUserId(null)}>
                  Close Details
                </button>
              </div>
            )
          )}
        </div>
      )}

      {/* UI Branch 3: Empty */}
      {filteredUsers.length === 0 ? (
        <p>No users match "{query}".</p>
      ) : (
        /* UI Branch 4: List */
        <ul style={{ listStyle: "none", padding: 0 }}>
          {filteredUsers.map((u) => {
            const isFav = favorites.includes(u.id);
            return (
              <li
                key={u.id}
                style={{
                  marginBottom: "12px",
                  padding: "10px",
                  border: "1px solid #eee",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <strong>{u.name}</strong> {isFav && "⭐"} — {u.email}
                  <div style={{ color: "gray", fontSize: "0.9em" }}>{u.address}</div>
                </div>

                <div style={{ display: "flex", gap: "6px" }}>
                  <button type="button" onClick={() => setSelectedUserId(u.id)}>
                    Details
                  </button>
                  <button type="button" onClick={() => handleToggleFavorite(u.id)}>
                    {isFav ? "Unfavorite" : "Favorite"}
                  </button>
                  <button type="button" onClick={() => handleDelete(u.id)}>
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}