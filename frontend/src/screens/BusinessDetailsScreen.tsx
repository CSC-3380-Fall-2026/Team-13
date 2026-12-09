import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import type { Business } from "../api";

interface BusinessDetailsProps {
  business: Business;
  onBack: () => void;
  onViewReviews: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  isSubmitted?: boolean;
  onEditBusiness?: (business: Business) => void;
  onDeleteBusiness?: (businessId: number | string) => void;
}

export default function BusinessDetailsScreen({
  business,
  onBack,
  onViewReviews,
  isFavorite,
  onToggleFavorite,
  isSubmitted = false,
  onEditBusiness,
  onDeleteBusiness,
}: BusinessDetailsProps) {
  function handleDelete() {
    Alert.alert(
      "Delete Business",
      `Are you sure you want to delete ${business.name}?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            if (onDeleteBusiness) {
              onDeleteBusiness(business.id);
              onBack();
            }
          },
        },
      ]
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
        accessibilityRole="button"
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <View style={styles.businessInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.businessName}>
              {business.name}
            </Text>

            {isSubmitted && (
              <View style={styles.yourBusinessBadge}>
                <Text style={styles.yourBusinessBadgeText}>
                  YOUR BUSINESS
                </Text>
              </View>
            )}
          </View>

          <Text style={styles.category}>
            {business.category || "Uncategorized"}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={onToggleFavorite}
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
        >
          <Text style={styles.favorite}>
            {isFavorite ? "♥" : "♡"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.text}>
          {business.description ||
            "No description provided."}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Business Hours
        </Text>

        <Text style={styles.text}>
          {business.hours || "Hours not provided."}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Location
        </Text>

        <Text style={styles.text}>
          {business.location}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Products / Services
        </Text>

        <Text style={styles.text}>
          {business.products ||
            "No products or services listed."}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Customer Reviews
        </Text>

        <TouchableOpacity
          onPress={onViewReviews}
          accessibilityRole="button"
          style={styles.reviewsButton}
        >
          <Text style={styles.reviewsButtonText}>
            View Reviews
          </Text>
        </TouchableOpacity>
      </View>

      {isSubmitted && (
        <View style={styles.manageSection}>
          <View style={styles.manageHeader}>
            <Text style={styles.manageTitle}>
              Your Business
            </Text>

            <Text style={styles.manageSubtitle}>
              Manage this business listing.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => {
              if (onEditBusiness) {
                onEditBusiness(business);
              }
            }}
          >
            <Text style={styles.editButtonText}>
              Edit Business
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDelete}
          >
            <Text style={styles.deleteButtonText}>
              Delete Business
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fbf8f3",
  },

  content: {
    padding: 24,
    paddingBottom: 50,
  },

  backButton: {
    marginTop: 25,
    marginBottom: 10,
  },

  backText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#ff6b21",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  businessInfo: {
    flex: 1,
    marginRight: 12,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },

  businessName: {
    fontSize: 30,
    fontWeight: "700",
    color: "#151515",
  },

  yourBusinessBadge: {
    backgroundColor: "#fff1e8",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
    marginTop: 4,
  },

  yourBusinessBadgeText: {
    color: "#ff6b21",
    fontSize: 9,
    fontWeight: "800",
  },

  category: {
    fontSize: 17,
    color: "#666666",
    marginTop: 5,
  },

  favoriteButton: {
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  favorite: {
    fontSize: 36,
    color: "#E63946",
  },

  section: {
    backgroundColor: "white",
    marginTop: 20,
    padding: 18,
    borderRadius: 17,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 10,
  },

  text: {
    fontSize: 15,
    lineHeight: 23,
    color: "#555555",
  },

  reviewsButton: {
    backgroundColor: "#151515",
    padding: 14,
    borderRadius: 20,
    alignItems: "center",
  },

  reviewsButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },

  manageSection: {
    backgroundColor: "#ffffff",
    marginTop: 20,
    padding: 18,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#ece8e2",
  },

  manageHeader: {
    marginBottom: 16,
  },

  manageTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#222222",
  },

  manageSubtitle: {
    fontSize: 13,
    color: "#777777",
    marginTop: 4,
  },

  editButton: {
    backgroundColor: "#151515",
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
  },

  editButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },

  deleteButton: {
    backgroundColor: "#fff6f5",
    borderWidth: 1,
    borderColor: "#f2c7c3",
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },

  deleteButtonText: {
    color: "#b42318",
    fontSize: 14,
    fontWeight: "700",
  },
});