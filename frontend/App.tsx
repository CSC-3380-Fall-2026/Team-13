import { useEffect, useState } from "react";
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

  function handleAddBusiness(newBusiness: Business) {
  setSubmittedBusinesses((previous) => [
    newBusiness,
    ...previous,
  ]);
}

  const [currentUser, setCurrentUser] =
    useState<AuthUser | null>(null);

  const localBusinesses: Business[] = [
    {
      id: 1,
      name: "Tiger Treats",
      location: "LSU Campus",
      category: "Food",
      hours: "Mon-Sun 10am-9pm",
      description:
        "A campus snack spot serving desserts, treats, and drinks.",
      products: "Desserts, snacks, drinks",
    },
    {
      id: 2,
      name: "Bengal Bandits",
      location: "LSU Campus",
      category: "Shopping",
      hours: "Mon-Sat 10am-7pm",
      description:
        "An LSU-inspired shop featuring clothing, accessories, and campus essentials.",
      products: "Clothing, accessories, campus items",
    },
    {
      id: 3,
      name: "Tiger Tapers and Styling",
      location: "LSU Campus",
      category: "Services",
      hours: "Mon-Sat 9am-7pm",
      description:
        "Haircuts and styling services for students near campus.",
      products: "Haircuts, styling, hair services",
    },
    {
      id: 4,
      name: "Bayou Bites",
      location: "LSU Campus",
      category: "Food",
      hours: "Mon-Sun 11am-10pm",
      description:
        "Quick meals and local-style bites near LSU.",
      products: "Meals, snacks, drinks",
    },
  ];

  function handleAuth(user: AuthUser) {
    setCurrentUser(user);
    setCurrentScreen("search");
  }

  function handleProfileUpdate(user: AuthUser) {
    setCurrentUser(user);
    setCurrentScreen("profile");
  }

  function handleLogout() {
    setCurrentUser(null);
    setFavorites([]);
    setCurrentScreen("login");
  }

    async function openBusiness(selection: Business | string) {
    try {
      let business: Business;

      if (typeof selection === "string") {
        const businesses = await apiRequest<Business[]>("/businesses");
        const matches = businesses.filter(
          (item) => item.name === selection
        );

        if (matches.length !== 1) {
          throw new Error("Please open this business from Search.");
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
        error instanceof Error ? error.message : "Please try again."
      );
    }
  }

  function toggleFavorite(favoriteKey: string) {
  setFavorites((previous) =>
    previous.includes(favoriteKey)
      ? previous.filter((key) => key !== favoriteKey)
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
        isFavorite={favorites.includes(`business:${selectedBusiness.id}`)}
        onToggleFavorite={() =>
           toggleFavorite(`business:${selectedBusiness.id}`)
        }
        onBack={() =>
          setCurrentScreen("search")
        }
        onViewReviews={() =>
          setCurrentScreen("reviews")
        }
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
              ← Back to Business
            </Text>
          </TouchableOpacity>

          <Text
            style={styles.reviewsBusinessName}
          >
            {selectedBusiness.name}
          </Text>
        </View>

        <ReviewsScreen
          key={selectedBusiness.id}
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
        submittedBusinesses={submittedBusinesses}
      />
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

  if (currentScreen === "submit") {
    return (
      <SubmitBusinessScreen
        onNavigate={setCurrentScreen}
        onAddBusiness={handleAddBusiness}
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
            size={20}
            color="#ffffff"
          />

          <Text style={styles.backButtonText}>
            Search
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SearchScreen
      onViewBusiness={openBusiness}
      onNavigate={setCurrentScreen}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
      submittedBusinesses={submittedBusinesses}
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
    left: 18,
    backgroundColor: "#151515",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
  },

  backButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    marginLeft: 5,
  },

  reviewsHeader: {
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: "#fbf8f3",
  },

  reviewsBackText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#ff6b21",
  },

  reviewsBusinessName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#151515",
    marginTop: 12,
  },
});