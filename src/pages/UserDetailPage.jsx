import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import { getUserById } from "../services/usersApi";
import { getInitials } from "../utils/getInitials";

function getWebsiteUrl(website) {
  return website.startsWith("http") ? website : `https://${website}`;
}

function UserDetailPage() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isNotFound, setIsNotFound] = useState(false);
  const [requestCount, setRequestCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      setIsLoading(true);
      setError("");
      setIsNotFound(false);

      try {
        const data = await getUserById(userId, { signal: controller.signal });
        setUser(data);
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }

        if (err.status === 404) {
          setIsNotFound(true);
        } else {
          setError("We could not load this user. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadUser();

    return () => controller.abort();
  }, [userId, requestCount]);

  function handleRetry() {
    setRequestCount((count) => count + 1);
  }

  if (isLoading) {
    return (
      <>
        <AppHeader />
        <main className="page-container">
          <div className="state-container loading-state" role="status" aria-live="polite">
            Loading user details…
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
            <Link to="/users" className="back-link">
              &larr; Back to Directory
            </Link>
          </div>
        </main>
      </>
    );
  }

  if (isNotFound || !user?.id) {
    return (
      <>
        <AppHeader />
        <main className="page-container">
          <div className="state-container empty-state">
            <h2>User not found</h2>
            <p>The requested user does not exist.</p>
            <Link to="/users" className="back-link">
              &larr; Back to Directory
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <AppHeader />
      <main className="page-container">
        <Link to="/users" className="back-link">
          &larr; Back to Directory
        </Link>

        <div className="detail-card">
          <div className="detail-header">
            <div className="detail-avatar" aria-hidden="true">
              {getInitials(user.name)}
            </div>
            <div>
              <h1>{user.name}</h1>
              <p className="user-username">@{user.username}</p>
            </div>
          </div>

          <section className="detail-section">
            <h2>Contact</h2>
            <dl className="detail-list">
              <dt className="detail-label">Email</dt>
              <dd className="detail-value">
                <a href={`mailto:${user.email}`}>{user.email}</a>
              </dd>

              <dt className="detail-label">Phone</dt>
              <dd className="detail-value">{user.phone}</dd>

              {user.website && (
                <>
                  <dt className="detail-label">Website</dt>
                  <dd className="detail-value">
                    <a
                      href={getWebsiteUrl(user.website)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {user.website}
                    </a>
                  </dd>
                </>
              )}
            </dl>
          </section>

          <section className="detail-section">
            <h2>Address</h2>
            <dl className="detail-list">
              <dt className="detail-label">Street</dt>
              <dd className="detail-value">{user.address?.street ?? "Not available"}</dd>

              <dt className="detail-label">Suite</dt>
              <dd className="detail-value">{user.address?.suite ?? "Not available"}</dd>

              <dt className="detail-label">City</dt>
              <dd className="detail-value">{user.address?.city ?? "Not available"}</dd>

              <dt className="detail-label">Zipcode</dt>
              <dd className="detail-value">{user.address?.zipcode ?? "Not available"}</dd>
            </dl>
          </section>

          <section className="detail-section">
            <h2>Company</h2>
            <dl className="detail-list">
              <dt className="detail-label">Name</dt>
              <dd className="detail-value">{user.company?.name ?? "Not available"}</dd>

              <dt className="detail-label">Catchphrase</dt>
              <dd className="detail-value">{user.company?.catchPhrase ?? "Not available"}</dd>

              <dt className="detail-label">Business</dt>
              <dd className="detail-value">{user.company?.bs ?? "Not available"}</dd>
            </dl>
          </section>
        </div>
      </main>
    </>
  );
}

export default UserDetailPage;
