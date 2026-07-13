import { afterEach, describe, expect, it, vi } from "vitest";
import { getUserById, getUsers } from "./usersApi";

function mockFetchOnce(response) {
  globalThis.fetch = vi.fn().mockResolvedValue(response);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("getUsers", () => {
  it("calls the correct /users URL", async () => {
    mockFetchOnce({ ok: true, json: async () => [] });

    await getUsers();

    expect(fetch).toHaveBeenCalledWith(
      "https://jsonplaceholder.typicode.com/users",
      {},
    );
  });

  it("returns parsed JSON after a successful response", async () => {
    const users = [{ id: 1, name: "Leanne Graham" }];
    mockFetchOnce({ ok: true, json: async () => users });

    await expect(getUsers()).resolves.toEqual(users);
  });

  it("throws an error containing the status for an unsuccessful response", async () => {
    mockFetchOnce({ ok: false, status: 500, json: async () => ({}) });

    await expect(getUsers()).rejects.toThrow(
      "Request failed with status 500.",
    );
  });

  it("preserves the HTTP status on a 500 error", async () => {
    mockFetchOnce({ ok: false, status: 500, json: async () => ({}) });

    await expect(getUsers()).rejects.toMatchObject({ status: 500 });
  });

  it("preserves the HTTP status on a 404 error", async () => {
    mockFetchOnce({ ok: false, status: 404, json: async () => ({}) });

    await expect(getUserById("9999")).rejects.toMatchObject({ status: 404 });
  });

  it("passes the supplied abort signal through to fetch", async () => {
    mockFetchOnce({ ok: true, json: async () => [] });
    const controller = new AbortController();

    await getUsers({ signal: controller.signal });

    expect(fetch).toHaveBeenCalledWith(
      "https://jsonplaceholder.typicode.com/users",
      { signal: controller.signal },
    );
  });
});

describe("getUserById", () => {
  it("calls the correct /users/:id URL", async () => {
    mockFetchOnce({ ok: true, json: async () => ({ id: 3 }) });

    await getUserById("3");

    expect(fetch).toHaveBeenCalledWith(
      "https://jsonplaceholder.typicode.com/users/3",
      {},
    );
  });
});
