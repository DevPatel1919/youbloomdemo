function SearchBar({ value, onChange, resultCount }) {
  return (
    <div className="search-controls">
      <label htmlFor="user-search" className="form-label">
        Search users
      </label>
      <div className="search-input-row">
        <input
          id="user-search"
          type="search"
          name="user-search"
          className="search-input"
          placeholder="Search by name, username, email, company, or city"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {value && (
          <button
            type="button"
            className="clear-search-button"
            aria-label="Clear search"
            onClick={() => onChange("")}
          >
            Clear
          </button>
        )}
      </div>
      <p className="search-results" aria-live="polite">
        {resultCount} {resultCount === 1 ? "user" : "users"} found
      </p>
    </div>
  );
}

export default SearchBar;
