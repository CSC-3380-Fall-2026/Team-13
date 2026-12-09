import { useState } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import WelcomeScreen from "./src/screens/WelcomeScreen";
import SearchScreen from "./src/screens/SearchScreen";
import BusinessDetailsScreen from "./src/screens/BusinessDetailsScreen";
import FavoritesScreen from "./src/screens/FavoritesScreen";
import MapScreen from "./src/screens/MapScreen";
import LoginScreen from "./src/screens/LoginScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import SignUpScreen from "./src/screens/SignUpScreen";
import SubmitBusinessScreen from "./src/screens/SubmitBusinessScreen";
import EventsScreen from "./src/screens/EventsScreen";
import EditProfileScreen from "./src/screens/EditProfileScreen";
import { ReviewsScreen } from "./src/ReviewsScreen";
import ForgotPasswordScreen from "./src/screens/ForgotPasswordScreen";

import { apiRequest } from "./src/api";
import type { Business } from "./src/api";
import type { AuthUser } from "./src/services/authApi";

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState("welcome");

  const [selectedBusiness, setSelectedBusiness] =
    useState<Business | null>(null);

  const [favorites, setFavorites] =
    useState<string[]>([]);

  const [submittedBusinesses, setSubmittedBusinesses] =
    useState<Business[]>([]);

  const [editingBusiness, setEditingBusiness] =
    useState<Business | null>(null);

  const [currentUser, setCurrentUser] =
    useState<AuthUser | null>(null);

  async function handleAddBusiness(
  newBusiness: Business
) {
  try {
    const savedBusiness =
      await apiRequest<Business>(
        "/businesses",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            newBusiness
          ),
        }
      );

    setSubmittedBusinesses(
      (previous) => [
        savedBusiness,
        ...previous,
      ]
    );

    setCurrentScreen("search");
  } catch (error) {
    Alert.alert(
      "Could not add business",
      error instanceof Error
        ? error.message
        : "Please try again."
    );
  }
}

  async function handleDeleteBusiness(
    businessId: number | string
  ) {
    try {
      await apiRequest(`/businesses/${businessId}`, {
        method: "DELETE",
      });

      setSubmittedBusinesses((previous) =>
        previous.filter(
          (business) => business.id !== businessId
        )
      );

      setFavorites((previous) =>
        previous.filter(
          (key) => key !== `business:${businessId}`
        )
      );

      if (selectedBusiness?.id === businessId) {
        setSelectedBusiness(null);
      }

      setCurrentScreen("search");
    } catch (error) {
      Alert.alert(
        "Could not delete business",
        error instanceof Error
          ? error.message
          : "Please try again."
      );
    }
  }

  function handleEditBusiness(
    business: Business
  ) {
    setEditingBusiness(business);
    setCurrentScreen("submit");
  }

  async function handleUpdateBusiness(
    updatedBusiness: Business
  ) {
    try {
      const savedBusiness =
        await apiRequest<Business>(
          `/businesses/${updatedBusiness.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedBusiness),
          }
        );

      setSubmittedBusinesses((previous) =>
        previous.map((business) =>
          business.id === savedBusiness.id
            ? savedBusiness
            : business
        )
      );

      setSelectedBusiness(savedBusiness);
      setEditingBusiness(null);
      setCurrentScreen("search");
    } catch (error) {
      Alert.alert(
        "Could not update business",
        error instanceof Error
          ? error.message
          : "Please try again."
      );
    }
  }

  function handleAuth(user: AuthUser) {
    setCurrentUser(user);
    setCurrentScreen("search");
  }

  function handleProfileUpdate(
    user: AuthUser
  ) {
    setCurrentUser(user);
    setCurrentScreen("profile");
  }

  function handleLogout() {
    setCurrentUser(null);
    setFavorites([]);
    setSelectedBusiness(null);
    setEditingBusiness(null);
    setCurrentScreen("login");
  }

  async function openBusiness(
    selection: Business | string
  ) {
    try {
      let business: Business;

      if (typeof selection === "string") {
        const businesses =
          await apiRequest<Business[]>(
            "/businesses"
          );

        const matches = businesses.filter(
          (item) => item.name === selection
        );

        if (matches.length !== 1) {
          throw new Error(
            "Please open this business from Search."
          );
        }

        business = matches[0];
      } else {
        business = selection;
      }

      setSelectedBusiness(business);
      setCurrentScreen("details");
    } catch (error) {
      Alert.alert(
        "Could not open business",
        error instanceof Error
          ? error.message
          : "Please try again."
      );
    }
  }

  function toggleFavorite(
    favoriteKey: string
  ) {
    setFavorites((previous) =>
      previous.includes(favoriteKey)
        ? previous.filter(
            (key) => key !== favoriteKey
          )
        : [...previous, favoriteKey]
    );
  }

  if (currentScreen === "welcome") {
    return (
      <WelcomeScreen
        onLogin={() =>
          setCurrentScreen("login")
        }
        onSignUp={() =>
          setCurrentScreen("signup")
        }
      />
    );
  }

  if (currentScreen === "login") {
    return (
      <LoginScreen
        onNavigate={setCurrentScreen}
        onLogin={handleAuth}
      />
    );
  }

  if (currentScreen === "forgotPassword") {
    return (
      <ForgotPasswordScreen
        onNavigate={setCurrentScreen}
      />
    );
  }

  if (currentScreen === "signup") {
    return (
      <SignUpScreen
        onNavigate={setCurrentScreen}
        onSignUp={handleAuth}
      />
    );
  }

  if (currentScreen === "editProfile") {
    if (!currentUser) {
      return (
        <LoginScreen
          onNavigate={setCurrentScreen}
          onLogin={handleAuth}
        />
      );
    }

    return (
      <EditProfileScreen
        user={currentUser}
        onSave={handleProfileUpdate}
        onCancel={() =>
          setCurrentScreen("profile")
        }
      />
    );
  }

  if (currentScreen === "profile") {
    if (!currentUser) {
      return (
        <LoginScreen
          onNavigate={setCurrentScreen}
          onLogin={handleAuth}
        />
      );
    }

    return (
      <ProfileScreen
        firstName={currentUser.firstName}
        lastName={currentUser.lastName}
        email={currentUser.email}
        onNavigate={setCurrentScreen}
        onLogout={handleLogout}
      />
    );
  }

  if (
    currentScreen === "details" &&
    selectedBusiness
  ) {
    return (
      <BusinessDetailsScreen
        business={selectedBusiness}
        isFavorite={favorites.includes(
          `business:${selectedBusiness.id}`
        )}
        onToggleFavorite={() =>
          toggleFavorite(
            `business:${selectedBusiness.id}`
          )
        }
        onBack={() =>
          setCurrentScreen("search")
        }
        onViewReviews={() =>
          setCurrentScreen("reviews")
        }
        isSubmitted={submittedBusinesses.some(
          (business) =>
            business.id === selectedBusiness.id
        )}
        onEditBusiness={handleEditBusiness}
        onDeleteBusiness={handleDeleteBusiness}
      />
    );
  }

  if (
    currentScreen === "reviews" &&
    selectedBusiness
  ) {
    return (
      <View style={styles.mapContainer}>
        <View style={styles.reviewsHeader}>
          <TouchableOpacity
            onPress={() =>
              setCurrentScreen("details")
            }
            accessibilityRole="button"
          >
            <Text style={styles.reviewsBackText}>
              ← Back
            </Text>
          </TouchableOpacity>
        </View>

        <ReviewsScreen
          businessId={selectedBusiness.id}
        />
      </View>
    );
  }

  if (currentScreen === "favorites") {
    return (
      <FavoritesScreen
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onViewBusiness={openBusiness}
        onNavigate={setCurrentScreen}
        submittedBusinesses={
          submittedBusinesses
        }
      />
    );
  }

  if (currentScreen === "submit") {
    return (
      <SubmitBusinessScreen
        onNavigate={(screen: string) => {
          if (screen !== "submit") {
            setEditingBusiness(null);
          }

          setCurrentScreen(screen);
        }}
        onAddBusiness={handleAddBusiness}
        editingBusiness={editingBusiness}
        onUpdateBusiness={
          handleUpdateBusiness
        }
      />
    );
  }

  if (currentScreen === "map") {
    return (
      <View style={styles.mapContainer}>
        <MapScreen />

        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            setCurrentScreen("search")
          }
        >
          <Ionicons
            name="arrow-back"
            size={18}
            color="#ffffff"
          />

          <Text style={styles.backButtonText}>
            Search
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (currentScreen === "events") {
    return (
      <EventsScreen
        onNavigate={setCurrentScreen}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    );
  }

  return (
    <SearchScreen
      onViewBusiness={openBusiness}
      onNavigate={setCurrentScreen}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
      submittedBusinesses={
        submittedBusinesses
      }
    />
  );
}

const styles = StyleSheet.create({
  mapContainer: {
    flex: 1,
  },

  backButton: {
    position: "absolute",
    top: 55,
    left: 20,
    backgroundColor: "#151515",
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  backButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 5,
  },

  reviewsHeader: {
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: "#fbf8f3",
  },

  reviewsBackText: {
    color: "#ff6b21",
    fontSize: 15,
    fontWeight: "700",
  },
});