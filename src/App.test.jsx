import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AuthProvider } from "./context/AuthContext";
import App from "./App";

describe("App", () => {
  it("redirects an unauthenticated user to the login page", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: /people directory/i }),
    ).toBeInTheDocument();
  });
});
