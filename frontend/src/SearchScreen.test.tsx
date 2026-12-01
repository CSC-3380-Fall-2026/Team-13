
import React from "react";
import {
  render,
  screen,
} from "@testing-library/react-native";
import SearchScreen from "./screens/SearchScreen";
import { apiRequest } from "./api";

jest.mock("./api", () => ({
  apiRequest: jest.fn(),
}));

jest.mock("@expo/vector-icons", () => ({
  Ionicons: () => null,
}));

const mockApiRequest = jest.mocked(apiRequest);

async function renderSearchScreen() {
  return await render(
    <SearchScreen
      onViewBusiness={jest.fn()}
      onNavigate={jest.fn()}
      favorites={[]}
      onToggleFavorite={jest.fn()}
    />
  );
}

describe("SearchScreen Component", () => {
  beforeEach(() => {
    mockApiRequest.mockReset();
  });

  it("handles an undefined backend response without crashing", async () => {
    mockApiRequest.mockResolvedValue(undefined);

    await renderSearchScreen();

    expect(
      await screen.findByText(
        "The server returned an invalid business list."
      )
    ).toBeTruthy();

    expect(screen.getByText("Retry")).toBeTruthy();
  });

  it("displays an empty state when no businesses are returned", async () => {
    mockApiRequest.mockResolvedValue([]);

    await renderSearchScreen();

    expect(
      await screen.findByText("No businesses found.")
    ).toBeTruthy();

    expect(mockApiRequest).toHaveBeenCalledWith(
      "/businesses"
    );
  });

  it("displays an error when the backend request fails", async () => {
    mockApiRequest.mockRejectedValue(
      new Error("Could not load businesses.")
    );

    await renderSearchScreen();

    expect(
      await screen.findByText("Could not load businesses.")
    ).toBeTruthy();

    expect(screen.getByText("Retry")).toBeTruthy();
  });

  it("displays businesses returned by the backend", async () => {
    mockApiRequest.mockResolvedValue([
      {
        id: 1,
        name: "City Roots Coffee Bar",
        location: "Baton Rouge",
        category: "Food",
        hours: null,
        description: null,
        products: null,
      },
    ]);

    await renderSearchScreen();

    expect(
      await screen.findByText("City Roots Coffee Bar")
    ).toBeTruthy();

    expect(
      screen.getByText("View Business")
    ).toBeTruthy();
  });
});
