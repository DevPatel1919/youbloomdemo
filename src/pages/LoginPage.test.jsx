import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import { AUTH_STORAGE_KEY } from "../utils/authConstants";
import LoginPage from "./LoginPage";

function renderLoginPage() {
  return render(
    <MemoryRouter initialEntries={["/login"]}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/users" element={<h1>Users</h1>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe("LoginPage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows a required error when submitted empty", async () => {
    const user = userEvent.setup();
    renderLoginPage();

    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Phone number is required.",
    );
  });

  it("shows a format error for a non-Kenyan number", async () => {
    const user = userEvent.setup();
    renderLoginPage();

    await user.type(screen.getByLabelText(/phone number/i), "+15551234567");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Enter a valid Kenyan phone number in the format +254XXXXXXXXX.",
    );
  });

  it("shows an unrecognized error for a correctly formatted but wrong number", async () => {
    const user = userEvent.setup();
    renderLoginPage();

    await user.type(screen.getByLabelText(/phone number/i), "+254700000000");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "The phone number is not recognized.",
    );
  });

  it("logs in and navigates to /users with the valid mock number", async () => {
    const user = userEvent.setup();
    renderLoginPage();

    await user.type(screen.getByLabelText(/phone number/i), "+254712345678");
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(localStorage.getItem(AUTH_STORAGE_KEY)).toBe("true");
    expect(
      await screen.findByRole("heading", { name: /users/i }),
    ).toBeInTheDocument();
  });
});
