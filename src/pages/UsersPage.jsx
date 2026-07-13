import { useEffect, useState } from "react";
import AppHeader from "../components/AppHeader";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";
import { getUsers } from "../services/usersApi";

function getFilteredUsers(users, searchQuery) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  if (!normalizedQuery) {
    return users;
  }

  return users.filter((user) => {
    const searchableValues = [
      user.name,
      user.username,
      user.email,
      user.company?.name,
      user.address?.city,
    ];

    return searchableValues
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(normalizedQuery));
  });
}

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [requestCount, setRequestCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      setIsLoading(true);
      setError("");

      try {
        const data = await getUsers({ signal: controller.signal });
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("We could not load the user directory. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadUsers();

    return () => controller.abort();
  }, [requestCount]);

  function handleRetry() {
    setRequestCount((count) => count + 1);
  }

  if (isLoading) {
    return (
      <>
        <AppHeader />
        <main className="page-container">
          <div className="state-container loading-state" role="status" aria-live="polite">
            Loading users…
          </div>
        </main>
      </>
    );
  }

  if (error) {
    return (
      <>
        <AppHeader />
        <main className="page-container">
          <div className="state-container error-state">
            <h2>Something went wrong</h2>
            <p>{error}</p>
            <button type="button" className="retry-button" onClick={handleRetry}>
              Retry
            </button>
          </div>
        </main>
      </>
    );
  }

  if (users.length === 0) {
    return (
      <>
        <AppHeader />
        <main className="page-container">
          <div className="state-container empty-state">
            <p>No users are currently available.</p>
          </div>
        </main>
      </>
    );
  }

  const filteredUsers = getFilteredUsers(users, searchQuery);

  return (
    <>
      <AppHeader />
      <main className="page-container">
        <h1 className="page-heading">Users</h1>
        <p className="page-description">Browse the JSONPlaceholder user directory.</p>

        <div className="search-section">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            resultCount={filteredUsers.length}
          />
        </div>

        {filteredUsers.length === 0 ? (
          <div className="state-container empty-state">
            <p>No users match your search.</p>
          </div>
        ) : (
          <div className="user-grid">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export default UsersPage;
