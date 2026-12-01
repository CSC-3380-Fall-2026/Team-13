
import React from "react";
import { Alert } from "react-native";
import {
  render,
  screen,
  fireEvent,
} from "@testing-library/react-native";
import { ReviewsScreen } from "./ReviewsScreen";
import { apiRequest } from "./api";

jest.mock("./api", () => ({
  apiRequest: jest.fn(),
}));

const mockApiRequest = jest.mocked(apiRequest);
const BUSINESS_ID = 1;

const TEXT = {
  writeReview: "Write a Review",
  submit: "Submit Review",
  ratingPlaceholder: "e.g., 5",
  commentPlaceholder: "Leave your review...",
  ratingError: "Choose a whole-number rating from 1 to 5.",
  commentError: "Please write a comment before submitting.",
};

const overall = (value: string) => `Overall Rating: ${value}`;
const total = (count: number) => `Total Reviews: ${count}`;

async function submitReview(rating: string, comment: string) {
  await fireEvent.press(
    await screen.findByText(TEXT.writeReview)
  );

  await fireEvent.changeText(
    screen.getByPlaceholderText(TEXT.ratingPlaceholder),
    rating
  );

  await fireEvent.changeText(
    screen.getByPlaceholderText(TEXT.commentPlaceholder),
    comment
  );

  await fireEvent.press(screen.getByText(TEXT.submit));
}

describe("ReviewsScreen review logic", () => {
  let alertSpy: jest.Spied<typeof Alert.alert>;

  beforeEach(async () => {
    mockApiRequest.mockReset();

    let nextReviewId = 1;

    mockApiRequest.mockImplementation(async (path, options) => {
      if (path !== `/businesses/${BUSINESS_ID}/reviews`) {
        throw new Error("Unexpected API endpoint");
      }

      if (options?.method === "POST") {
        const body = JSON.parse(String(options.body));

        return {
          id: nextReviewId++,
          businessId: String(BUSINESS_ID),
          rating: body.rating,
          text: body.text,
        };
      }

      return [];
    });

    alertSpy = jest
      .spyOn(Alert, "alert")
      .mockImplementation(() => {});

    await render(
      <ReviewsScreen businessId={BUSINESS_ID} />
    );

    await screen.findByText(TEXT.writeReview);
  });

  afterEach(() => {
    alertSpy.mockRestore();
  });

  describe("initial state", () => {
    it("shows no ratings and zero reviews", () => {
      expect(
        screen.getByText(overall("No ratings yet"))
      ).toBeTruthy();

      expect(screen.getByText(total(0))).toBeTruthy();

      expect(mockApiRequest).toHaveBeenCalledWith(
        `/businesses/${BUSINESS_ID}/reviews`
      );
    });
  });

  describe("rating validation", () => {
    it("rejects a missing rating", async () => {
      await submitReview("", "Great spot");

      expect(
        screen.getByText(TEXT.ratingError)
      ).toBeTruthy();

      expect(screen.getByText(total(0))).toBeTruthy();
      expect(mockApiRequest).toHaveBeenCalledTimes(1);
    });

    it.each(["0", "6", "-1", "abc", "2.5"])(
      'rejects invalid rating "%s"',
      async (badRating) => {
        await submitReview(badRating, "Great spot");

        expect(
          screen.getByText(TEXT.ratingError)
        ).toBeTruthy();

        expect(screen.getByText(total(0))).toBeTruthy();
        expect(mockApiRequest).toHaveBeenCalledTimes(1);
      }
    );
  });

  describe("comment validation", () => {
    it.each([
      ["empty", ""],
      ["whitespace-only", "   "],
    ])("rejects a %s comment", async (_label, comment) => {
      await submitReview("4", comment);

      expect(
        screen.getByText(TEXT.commentError)
      ).toBeTruthy();

      expect(screen.getByText(total(0))).toBeTruthy();
      expect(mockApiRequest).toHaveBeenCalledTimes(1);
    });
  });

  describe("rating math", () => {
    it("accepts a valid review without showing an alert", async () => {
      await submitReview("5", "Amazing place!");

      expect(
        await screen.findByText(overall("5.0"))
      ).toBeTruthy();

      expect(screen.getByText(total(1))).toBeTruthy();
      expect(alertSpy).not.toHaveBeenCalled();

      expect(mockApiRequest).toHaveBeenCalledWith(
        `/businesses/${BUSINESS_ID}/reviews`,
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify({
            rating: 5,
            text: "Amazing place!",
          }),
        })
      );
    });

    it("updates the average and count across multiple reviews", async () => {
      await submitReview("5", "Amazing place!");

      await screen.findByText(total(1));

      await submitReview("3", "It was okay.");

      expect(
        await screen.findByText(overall("4.0"))
      ).toBeTruthy();

      expect(screen.getByText(total(2))).toBeTruthy();
    });

    it("formats non-whole averages to one decimal place", async () => {
      await submitReview("5", "Loved it");

      await screen.findByText(total(1));

      await submitReview("4", "Pretty good");

      expect(
        await screen.findByText(overall("4.5"))
      ).toBeTruthy();

      expect(screen.getByText(total(2))).toBeTruthy();
    });
  });
});
