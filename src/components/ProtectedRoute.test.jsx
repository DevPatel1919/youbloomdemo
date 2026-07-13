import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import { AUTH_STORAGE_KEY } from "../utils/authConstants";
import ProtectedRoute from "./ProtectedRoute";

function renderProtectedRoute() {
  return render(
    <MemoryRouter initialEntries={["/users"]}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<h1>Login</h1>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/users" element={<h1>Users</h1>} />
          </Route>
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe("ProtectedRoute", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("redirects a logged-out user to /login", () => {
    renderProtectedRoute();

    expect(
      screen.getByRole("heading", { name: /login/i }),
    ).toBeInTheDocument();
  });

  it("renders the protected page for an authenticated user", () => {
    localStorage.setItem(AUTH_STORAGE_KEY, "true");
    renderProtectedRoute();

    expect(
      screen.getByRole("heading", { name: /users/i }),
    ).toBeInTheDocument();
  });
});
