import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import { AUTH_STORAGE_KEY } from "../utils/authConstants";
import { getUserById } from "../services/usersApi";
import UserDetailPage from "./UserDetailPage";

vi.mock("../services/usersApi", () => ({
  getUserById: vi.fn(),
}));

const user = {
  id: 3,
  name: "Clementine Bauch",
  username: "Samantha",
  email: "nathan@example.com",
  phone: "1-463-123-4447",
  website: "ramiro.info",
  address: {
    street: "Douglas Extension",
    suite: "Suite 847",
    city: "McKenziehaven",
    zipcode: "59590-4157",
  },
  company: {
    name: "Romaguera-Jacobson",
    catchPhrase: "Face to face bifurcated interface",
    bs: "e-enable strategic applications",
  },
};

function renderUserDetailPage(userId = "3") {
  return render(
    <MemoryRouter initialEntries={[`/users/${userId}`]}>
      <AuthProvider>
        <Routes>
          <Route path="/users/:userId" element={<UserDetailPage />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe("UserDetailPage", () => {
  beforeEach(() => {
    localStorage.setItem(AUTH_STORAGE_KEY, "true");
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it("shows a loading state while the request is pending", () => {
    getUserById.mockReturnValue(new Promise(() => {}));

    renderUserDetailPage();

    expect(screen.getByText(/loading user details/i)).toBeInTheDocument();
  });

  it("renders the user's details after a successful fetch", async () => {
    getUserById.mockResolvedValue(user);

    renderUserDetailPage();

    expect(await screen.findByText("Clementine Bauch")).toBeInTheDocument();
    expect(screen.getByText("@Samantha")).toBeInTheDocument();
    expect(screen.getByText("nathan@example.com")).toBeInTheDocument();
    expect(screen.getByText("1-463-123-4447")).toBeInTheDocument();
    expect(screen.getByText("ramiro.info")).toBeInTheDocument();
    expect(screen.getByText("McKenziehaven")).toBeInTheDocument();
    expect(screen.getByText("Romaguera-Jacobson")).toBeInTheDocument();
  });

  it("requests the user matching the route ID", async () => {
    getUserById.mockResolvedValue(user);

    renderUserDetailPage("3");
    await screen.findByText("Clementine Bauch");

    expect(getUserById).toHaveBeenCalledWith(
      "3",
      expect.objectContaining({ signal: expect.anything() }),
    );
  });

  it("shows a not-found state for an empty response", async () => {
    getUserById.mockResolvedValue({});

    renderUserDetailPage("999");

    expect(await screen.findByText("User not found")).toBeInTheDocument();
  });

  it("shows the not-found state for a 404 error without a Retry button", async () => {
    const notFoundError = new Error("Request failed with status 404.");
    notFoundError.status = 404;
    getUserById.mockRejectedValue(notFoundError);

    renderUserDetailPage("9999");

    expect(await screen.findByText("User not found")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /retry/i }),
    ).not.toBeInTheDocument();
  });

  it("shows a friendly error state when the request fails", async () => {
    getUserById.mockRejectedValue(new Error("network error"));

    renderUserDetailPage();

    expect(
      await screen.findByText("We could not load this user. Please try again."),
    ).toBeInTheDocument();
  });

  it("shows a Retry button for a 500 error", async () => {
    const serverError = new Error("Request failed with status 500.");
    serverError.status = 500;
    getUserById.mockRejectedValue(serverError);

    renderUserDetailPage();

    expect(
      await screen.findByText("We could not load this user. Please try again."),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /retry/i })).toBeInTheDocument();
  });

  it("retries the request and shows the user on success", async () => {
    const testUser = userEvent.setup();
    getUserById.mockRejectedValueOnce(new Error("network error"));
    getUserById.mockResolvedValueOnce(user);

    renderUserDetailPage();
    await screen.findByText("We could not load this user. Please try again.");

    await testUser.click(screen.getByRole("button", { name: /retry/i }));

    expect(await screen.findByText("Clementine Bauch")).toBeInTheDocument();
  });
});
