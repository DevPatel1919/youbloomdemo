const API_BASE_URL = "https://jsonplaceholder.typicode.com";

async function fetchJson(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);

  if (!response.ok) {
    const error = new Error(`Request failed with status ${response.status}.`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

export async function getUsers(options = {}) {
  return fetchJson("/users", options);
}

export async function getUserById(userId, options = {}) {
  return fetchJson(`/users/${userId}`, options);
}
