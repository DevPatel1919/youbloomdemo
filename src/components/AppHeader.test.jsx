import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import { AUTH_STORAGE_KEY } from "../utils/authConstants";
import AppHeader from "./AppHeader";

describe("AppHeader", () => {
  beforeEach(() => {
    localStorage.setItem(AUTH_STORAGE_KEY, "true");
  });

  it("logs the user out and navigates to /login", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/users"]}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<h1>Login</h1>} />
            <Route path="/users" element={<AppHeader />} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: /logout/i }));

    expect(localStorage.getItem(AUTH_STORAGE_KEY)).toBeNull();
    expect(
      screen.getByRole("heading", { name: /login/i }),
    ).toBeInTheDocument();
  });
});
