import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import type { Business } from "../api";

interface BusinessDetailsProps {
  business: Business;
  onBack: () => void;
  onViewReviews: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;

  isSubmitted?: boolean;
  onEditBusiness?: (business: Business) => void;
  onDeleteBusiness?: (
    businessId: number | string
  ) => void;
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
            }
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={
          styles.scrollContent
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onBack}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#222"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={onToggleFavorite}
          >
            <Ionicons
              name={
                isFavorite
                  ? "heart"
                  : "heart-outline"
              }
              size={25}
              color={
                isFavorite
                  ? "#ff6b21"
                  : "#222"
              }
            />
          </TouchableOpacity>
        </View>

        <View style={styles.titleSection}>
          <View style={styles.titleRow}>
            <Text style={styles.businessName}>
              {business.name}
            </Text>

            {isSubmitted && (
              <View
                style={
                  styles.yourBusinessBadge
                }
              >
                <Text
                  style={
                    styles.yourBusinessBadgeText
                  }
                >
                  YOUR BUSINESS
                </Text>
              </View>
            )}
          </View>

          <Text style={styles.category}>
            {business.category ||
              "Local Business"}
          </Text>

          <Text style={styles.location}>
            {business.location}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            About
          </Text>

          <View style={styles.card}>
            <Text style={styles.bodyText}>
              {business.description ||
                "No description available."}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Business Hours
          </Text>

          <View style={styles.card}>
            <View style={styles.infoRow}>
              <Ionicons
                name="time-outline"
                size={21}
                color="#ff6b21"
              />

              <Text style={styles.infoText}>
                {business.hours ||
                  "Hours not listed"}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Location
          </Text>

          <View style={styles.card}>
            <View style={styles.infoRow}>
              <Ionicons
                name="location-outline"
                size={21}
                color="#ff6b21"
              />

              <Text style={styles.infoText}>
                {business.location}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Products / Services
          </Text>

          <View style={styles.card}>
            <Text style={styles.bodyText}>
              {business.products ||
                "No products or services listed."}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Customer Reviews
          </Text>

          <TouchableOpacity
            style={styles.reviewButton}
            onPress={onViewReviews}
          >
            <View style={styles.infoRow}>
              <Ionicons
                name="star-outline"
                size={21}
                color="#ff6b21"
              />

              <Text
                style={
                  styles.reviewButtonText
                }
              >
                View Reviews
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#777"
            />
          </TouchableOpacity>
        </View>

        {isSubmitted && (
          <View style={styles.manageSection}>
            <View style={styles.manageHeader}>
              <Text style={styles.manageTitle}>
                Your Business
              </Text>

              <Text
                style={styles.manageSubtitle}
              >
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
              <Ionicons
                name="create-outline"
                size={20}
                color="#ffffff"
              />

              <Text
                style={
                  styles.editButtonText
                }
              >
                Edit Business
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={handleDelete}
            >
              <Ionicons
                name="trash-outline"
                size={20}
                color="#c0392b"
              />

              <Text
                style={
                  styles.deleteButtonText
                }
              >
                Delete Business
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fbf8f3",
  },

  scrollContent: {
    paddingBottom: 50,
  },

  header: {
    paddingTop: 55,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },

  titleSection: {
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 12,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },

  businessName: {
    fontSize: 30,
    fontWeight: "800",
    color: "#1f1f1f",
    flexShrink: 1,
  },

  yourBusinessBadge: {
    backgroundColor: "#fff0e6",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
  },

  yourBusinessBadgeText: {
    color: "#ff6b21",
    fontSize: 10,
    fontWeight: "800",
  },

  category: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "600",
    color: "#ff6b21",
  },

  location: {
    marginTop: 5,
    fontSize: 14,
    color: "#777",
  },

  section: {
    paddingHorizontal: 22,
    marginTop: 25,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#222",
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 18,
  },

  bodyText: {
    color: "#555",
    fontSize: 15,
    lineHeight: 22,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  infoText: {
    marginLeft: 10,
    color: "#444",
    fontSize: 15,
    flex: 1,
  },

  reviewButton: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  reviewButtonText: {
    marginLeft: 10,
    color: "#333",
    fontSize: 15,
    fontWeight: "700",
  },

  manageSection: {
    marginHorizontal: 22,
    marginTop: 30,
    padding: 18,
    borderRadius: 18,
    backgroundColor: "#ffffff",
  },

  manageHeader: {
    marginBottom: 16,
  },

  manageTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#222",
  },

  manageSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#777",
  },

  editButton: {
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: "#ff6b21",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  editButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "800",
  },

  deleteButton: {
    minHeight: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e5b4ae",
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  deleteButtonText: {
    color: "#c0392b",
    fontSize: 15,
    fontWeight: "800",
  },
});