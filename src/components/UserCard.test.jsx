import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import UserCard from "./UserCard";

const user = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "leanne@example.com",
  company: { name: "Romaguera-Crona" },
  address: { city: "Gwenborough" },
};

function renderUserCard() {
  return render(
    <MemoryRouter>
      <UserCard user={user} />
    </MemoryRouter>,
  );
}

describe("UserCard", () => {
  it("displays the user's name, username, email, company, and city", () => {
    renderUserCard();

    expect(screen.getByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.getByText("@Bret")).toBeInTheDocument();
    expect(screen.getByText("leanne@example.com")).toBeInTheDocument();
    expect(screen.getByText("Romaguera-Crona")).toBeInTheDocument();
    expect(screen.getByText("Gwenborough")).toBeInTheDocument();
  });

  it("links to the correct user detail path", () => {
    renderUserCard();

    expect(screen.getByRole("link")).toHaveAttribute("href", "/users/1");
  });

  it("shows the correct initials for a two-word name", () => {
    renderUserCard();

    expect(screen.getByText("LG")).toBeInTheDocument();
  });
});
