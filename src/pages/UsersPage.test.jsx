import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import { AUTH_STORAGE_KEY } from "../utils/authConstants";
import { getUsers } from "../services/usersApi";
import UsersPage from "./UsersPage";

vi.mock("../services/usersApi", () => ({
  getUsers: vi.fn(),
}));

const users = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "leanne@example.com",
    company: { name: "Romaguera-Crona" },
    address: { city: "Gwenborough" },
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "ervin@example.com",
    company: { name: "Deckow-Crist" },
    address: { city: "Wisokyburgh" },
  },
  {
    id: 3,
    name: "Clementine Bauch",
    username: "Samantha",
    email: "nathan@example.com",
    company: { name: "Romaguera-Jacobson" },
    address: { city: "McKenziehaven" },
  },
];

function renderUsersPage() {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <UsersPage />
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe("UsersPage", () => {
  beforeEach(() => {
    localStorage.setItem(AUTH_STORAGE_KEY, "true");
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it("shows a loading state while the request is pending", () => {
    getUsers.mockReturnValue(new Promise(() => {}));

    renderUsersPage();

    expect(screen.getByText(/loading users/i)).toBeInTheDocument();
  });

  it("renders users after a successful fetch", async () => {
    getUsers.mockResolvedValue(users);

    renderUsersPage();

    expect(await screen.findByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
    expect(screen.getByText("Clementine Bauch")).toBeInTheDocument();
  });

  it("filters users by name", async () => {
    const user = userEvent.setup();
    getUsers.mockResolvedValue(users);

    renderUsersPage();
    await screen.findByText("Leanne Graham");

    await user.type(screen.getByLabelText(/search users/i), "Leanne");

    expect(screen.getByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.queryByText("Ervin Howell")).not.toBeInTheDocument();
  });

  it("filters users by city", async () => {
    const user = userEvent.setup();
    getUsers.mockResolvedValue(users);

    renderUsersPage();
    await screen.findByText("Leanne Graham");

    await user.type(screen.getByLabelText(/search users/i), "wisokyburgh");

    expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
    expect(screen.queryByText("Leanne Graham")).not.toBeInTheDocument();
  });

  it("shows a no-results message for a nonmatching search", async () => {
    const user = userEvent.setup();
    getUsers.mockResolvedValue(users);

    renderUsersPage();
    await screen.findByText("Leanne Graham");

    await user.type(screen.getByLabelText(/search users/i), "no such user");

    expect(
      screen.getByText("No users match your search."),
    ).toBeInTheDocument();
  });

  it("restores all users when the search is cleared", async () => {
    const user = userEvent.setup();
    getUsers.mockResolvedValue(users);

    renderUsersPage();
    await screen.findByText("Leanne Graham");

    await user.type(screen.getByLabelText(/search users/i), "Leanne");
    await user.click(screen.getByRole("button", { name: /clear search/i }));

    expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
    expect(screen.getByText("Clementine Bauch")).toBeInTheDocument();
  });

  it("shows a friendly error state when the request fails", async () => {
    getUsers.mockRejectedValue(new Error("network error"));

    renderUsersPage();

    expect(
      await screen.findByText(
        "We could not load the user directory. Please try again.",
      ),
    ).toBeInTheDocument();
  });

  it("retries the request and shows users on success", async () => {
    const user = userEvent.setup();
    getUsers.mockRejectedValueOnce(new Error("network error"));
    getUsers.mockResolvedValueOnce(users);

    renderUsersPage();
    await screen.findByText(
      "We could not load the user directory. Please try again.",
    );

    await user.click(screen.getByRole("button", { name: /retry/i }));

    expect(await screen.findByText("Leanne Graham")).toBeInTheDocument();
  });
});
