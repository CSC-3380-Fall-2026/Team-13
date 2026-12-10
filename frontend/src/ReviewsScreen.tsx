import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
  Alert,
  TouchableOpacity,
} from "react-native";
import { apiRequest } from "./api";
import { Ionicons } from "@expo/vector-icons";

interface Review {
  id: number;
  businessId: string;
  rating: number;
  text: string;
}

interface ReviewsScreenProps {
  businessId: number;
}

export const ReviewsScreen = ({
  businessId,
}: ReviewsScreenProps) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentRating, setCurrentRating] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [isReviewing, setIsReviewing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const deletionInProgress = useRef(false);
  const submissionInProgress = useRef(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function loadReviews() {
      setIsLoading(true);
      setLoadError("");
      setReviews([]);

      try {
        const data = await apiRequest<Review[]>(
          `/businesses/${businessId}/reviews`
        );

        if (!Array.isArray(data)) {
          throw new Error("The server returned an invalid review list.");
        }

        if (active) setReviews(data);
      } catch (error) {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could not load reviews."
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadReviews();

    return () => {
      active = false;
    };
  }, [businessId, reloadKey]);

  const overallRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "No ratings yet";

  const handleSubmit = async () => {
        if (
      submissionInProgress.current ||
      deletionInProgress.current ||
      isLoading ||
      loadError
    ) {
      return;
    }

    setSubmitError("");

    const rating = Number(currentRating);
    const text = reviewText.trim();

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      setSubmitError("Choose a whole-number rating from 1 to 5.");
      return;
    }

    if (!text) {
      setSubmitError("Please write a comment before submitting.");
      return;
    }

    if (text.length > 2000) {
      setSubmitError("Comments must be 2000 characters or fewer.");
      return;
    }

    submissionInProgress.current = true;
    setIsSubmitting(true);

    try {
      const savedReview = await apiRequest<Review>(
        `/businesses/${businessId}/reviews`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ rating, text }),
        }
      );

      if (!mounted.current) return;

      setReviews((previous) => [savedReview, ...previous]);
      setCurrentRating("");
      setReviewText("");
      setSubmitError("");
      setIsReviewing(false);
    } catch (error) {
      if (mounted.current) {
        setSubmitError(
          error instanceof Error
            ? error.message
            : "Could not save your review. Please try again."
        );
      }
    } finally {
      submissionInProgress.current = false;

      if (mounted.current) setIsSubmitting(false);
    }
  };

    async function deleteReview(reviewId: number) {
    if (
      deletionInProgress.current ||
      submissionInProgress.current
    ) {
      return;
    }

    deletionInProgress.current = true;
    setDeletingId(reviewId);
    setDeleteError("");

    try {
      await apiRequest<void>(
        `/businesses/${businessId}/reviews/${reviewId}`,
        { method: "DELETE" }
      );

      if (mounted.current) {
        setReviews((previous) =>
          previous.filter((review) => review.id !== reviewId)
        );
      }
    } catch (error) {
      if (mounted.current) {
        setDeleteError(
          error instanceof Error
            ? error.message
            : "Could not delete the review. Please try again."
        );
      }
    } finally {
      deletionInProgress.current = false;

      if (mounted.current) {
        setDeletingId(null);
      }
    }
  }

  function confirmDelete(reviewId: number) {
    if (
      deletionInProgress.current ||
      submissionInProgress.current
    ) {
      return;
    }

    Alert.alert(
      "Delete review?",
      "This will permanently remove this review.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            void deleteReview(reviewId);
          },
        },
      ]
    );
  }

  const handleCancel = () => {
    if (submissionInProgress.current) return;

    setCurrentRating("");
    setReviewText("");
    setSubmitError("");
    setIsReviewing(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Overall Rating: {overallRating}
      </Text>

      <Text style={styles.subHeader}>
        Total Reviews: {reviews.length}
      </Text>

      {isLoading ? (
        <Text>Loading reviews...</Text>
      ) : loadError ? (
        <View>
          <Text style={styles.error}>{loadError}</Text>
          <Button
            title="Retry"
            onPress={() => setReloadKey((value) => value + 1)}
          />
        </View>
      ) : (
        <>
          {!isReviewing ? (
            <Button
              title="Write a Review"
              onPress={() => {
                setSubmitError("");
                setIsReviewing(true);
              }}
            />
          ) : (
            <View style={styles.form}>
              <Text>Rate this business (1–5 stars):</Text>

                            <Text>Rate this business:</Text>

              <View style={styles.starRow}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity
                    key={star}
                    style={styles.starButton}
                    disabled={isSubmitting}
                    accessibilityRole="button"
                    accessibilityLabel={`Rate ${star} out of 5 stars`}
                    accessibilityState={{
                      selected: Number(currentRating) === star,
                      disabled: isSubmitting,
                    }}
                    onPress={() => {
                      setCurrentRating(String(star));
                      setSubmitError("");
                    }}
                  >
                    <Ionicons
                      name={
                        star <= Number(currentRating)
                          ? "star"
                          : "star-outline"
                      }
                      size={32}
                      color="#ff6b21"
                    />
                  </TouchableOpacity>
                ))}
              </View>

              <Text>
                {currentRating
                  ? `${currentRating} out of 5 stars selected`
                  : "Tap a star to choose your rating."}
              </Text>

              <Text>Tell us about your experience:</Text>

              <TextInput
                style={[styles.input, styles.textArea]}
                value={reviewText}
                onChangeText={setReviewText}
                placeholder="Leave your review..."
                multiline
                maxLength={2000}
                editable={!isSubmitting}
                accessibilityLabel="Review comment"
              />

              {!!submitError && (
                <Text style={styles.error} accessibilityRole="alert">
                  {submitError}
                </Text>
              )}

              <View style={styles.buttonRow}>
                <Button
                  title={isSubmitting ? "Saving..." : "Submit Review"}
                  onPress={handleSubmit}
                  disabled={isSubmitting}
                />

                <Button
                  title="Cancel"
                  color="red"
                  onPress={handleCancel}
                  disabled={isSubmitting}
                />
              </View>
            </View>
          )}

          <Text style={styles.reviewsTitle}>Recent Reviews:</Text>
                    {!!deleteError && (
            <Text style={styles.error} accessibilityRole="alert">
              {deleteError}
            </Text>
          )}

          <FlatList
            data={reviews}
            keyExtractor={(item) => String(item.id)}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <Text>No reviews yet. Be the first to leave one!</Text>
            }
                        renderItem={({ item }) => (
              <View style={styles.reviewItem}>
                                <View
                  style={styles.starRow}
                  accessible
                  accessibilityLabel={`${item.rating} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Ionicons
                      key={star}
                      name={
                        star <= item.rating ? "star" : "star-outline"
                      }
                      size={20}
                      color="#ff6b21"
                      style={{ marginRight: 4 }}
                    />
                  ))}

                  <Text>{item.rating}/5</Text>
                </View>

                <Text>{item.text}</Text>

                <Button
                  title={
                    deletingId === item.id
                      ? "Deleting..."
                      : "Delete Review"
                  }
                  color="#b00020"
                  disabled={deletingId !== null || isSubmitting}
                  onPress={() => confirmDelete(item.id)}
                  accessibilityLabel={`Delete review: ${item.text}`}
                />
              </View>
            )}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
  },
  subHeader: {
    fontSize: 16,
    marginBottom: 20,
  },
  form: {
    marginBottom: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  reviewItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  reviewStars: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  reviewsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },
  error: {
    color: "#b00020",
    marginBottom: 12,
  },
    starRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
  },
  starButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});