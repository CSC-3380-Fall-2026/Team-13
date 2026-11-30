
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
import { ReviewsScreen } from "./src/ReviewsScreen";
import { apiRequest } from "./src/api";
import type { Business } from "./src/api";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("welcome");
  const [screenHistory, setScreenHistory] = useState<string[]>([]);

  const [selectedBusiness, setSelectedBusiness] =
    useState<Business | null>(null);

  const [favorites, setFavorites] = useState<string[]>([]);
  const [userFirstName, setUserFirstName] = useState("");
  const [userLastName, setUserLastName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  function navigateTo(nextScreen: string) {
    if (nextScreen === currentScreen) return;

    setScreenHistory((prev) => [...prev, currentScreen]);
    setCurrentScreen(nextScreen);
  }

  function goBack() {
    if (screenHistory.length > 0) {
      const previousScreen =
        screenHistory[screenHistory.length - 1];

      setScreenHistory((prev) => prev.slice(0, -1));
      setCurrentScreen(previousScreen);
    } else {
      setCurrentScreen("search");
    }
  }

  function handleLogout() {
    setScreenHistory([]);
<<<<<<< HEAD
=======
    setSelectedBusiness(null);
    setFavorites([]);
    setUserFirstName("");
    setUserLastName("");
    setUserEmail("");
>>>>>>> origin/dev
    setCurrentScreen("login");
  }

  async function openBusiness(selection: Business | string) {
    try {
      let business: Business;

      if (typeof selection === "string") {
        const businesses =
          await apiRequest<Business[]>("/businesses");

        const matches = businesses.filter(
          (item) => item.name === selection
        );

        if (matches.length !== 1) {
          throw new Error(
            "Please open this business from Search so we can identify it correctly."
          );
        }

        business = matches[0];
      } else {
        business = selection;
      }

      setSelectedBusiness(business);
      navigateTo("details");
    } catch (error) {
      Alert.alert(
        "Could not open business",
        error instanceof Error
          ? error.message
          : "Please try again."
      );
    }
  }

  function toggleFavorite(businessName: string) {
    setFavorites((previousFavorites) =>
      previousFavorites.includes(businessName)
        ? previousFavorites.filter(
            (name) => name !== businessName
          )
        : [...previousFavorites, businessName]
    );
  }

  function handleSignUp(
    firstName: string,
    lastName: string,
    email: string
  ) {
    setUserFirstName(firstName);
    setUserLastName(lastName);
    setUserEmail(email);
<<<<<<< HEAD
=======

>>>>>>> origin/dev
    setScreenHistory([]);
    setCurrentScreen("search");
  }

  const showFloatingBackButton = [
<<<<<<< HEAD
    "signup",
    "profile",
    "favorites",
    "submit",
    "map",
    "events",
  ].includes(currentScreen);

  function renderScreen() {
    if (currentScreen === "welcome") {
      return (
        <WelcomeScreen
          onLogin={() => navigateTo("login")}
          onSignUp={() => navigateTo("signup")}
        />
      );
    }

    if (currentScreen === "login") {
      return <LoginScreen onNavigate={navigateTo} />;
    }
=======
    "map",
    "favorites",
    "events",
    "submitBusiness",
  ].includes(currentScreen);
>>>>>>> origin/dev

  function renderScreen() {
    switch (currentScreen) {
      case "welcome":
        return (
          <WelcomeScreen
            onLogin={() => navigateTo("login")}
            onSignUp={() => navigateTo("signup")}
          />
        );

      case "login":
        return (
          <LoginScreen
            onNavigate={navigateTo}
          />
        );

      case "signup":
        return (
          <SignUpScreen
            onNavigate={navigateTo}
            onSignUp={handleSignUp}
          />
        );

      case "profile":
  return (
    <ProfileScreen
      firstName={userFirstName}
      lastName={userLastName}
      email={userEmail}
      onNavigate={navigateTo}
      onLogout={handleLogout}
    />
  );
      case "details":
        if (!selectedBusiness) {
          return (
            <View style={styles.emptyContainer}>
              <Text>No business selected.</Text>

              <TouchableOpacity onPress={goBack}>
                <Text style={styles.reviewsBackText}>
                  Go Back
                </Text>
              </TouchableOpacity>
            </View>
          );
        }

        return (
          <BusinessDetailsScreen
            business={selectedBusiness}
            onBack={goBack}
            onViewReviews={() => navigateTo("reviews")}
          />
        );

      case "reviews":
        if (!selectedBusiness) {
          return (
            <View style={styles.emptyContainer}>
              <Text>No business selected.</Text>

              <TouchableOpacity onPress={goBack}>
                <Text style={styles.reviewsBackText}>
                  Go Back
                </Text>
              </TouchableOpacity>
            </View>
          );
        }

        return (
          <View style={styles.mapContainer}>
            <View style={styles.reviewsHeader}>
              <TouchableOpacity
                onPress={goBack}
                accessibilityRole="button"
                accessibilityLabel="Back to business details"
              >
                <Text style={styles.reviewsBackText}>
                  ← Back to Business
                </Text>
              </TouchableOpacity>

              <Text style={styles.reviewsBusinessName}>
                {selectedBusiness.name}
              </Text>
            </View>

            <ReviewsScreen
              key={selectedBusiness.id}
              businessId={selectedBusiness.id}
            />
          </View>
        );

      case "map":
        return <MapScreen />;

      case "favorites":
  return (
    <FavoritesScreen
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
      onViewBusiness={openBusiness}
      onNavigate={navigateTo}
    />
  );

      case "events":
        return <EventsScreen onNavigate={navigateTo} />;

      case "submitBusiness":
      case "submit":
        return <SubmitBusinessScreen />;

      case "search":
      default:
        return (
          <SearchScreen
            onViewBusiness={openBusiness}
            onNavigate={navigateTo}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        );
    }
<<<<<<< HEAD

    if (currentScreen === "profile") {
      return (
        <ProfileScreen
          firstName={userFirstName}
          lastName={userLastName}
          email={userEmail}
          onNavigate={navigateTo}
          onLogout={handleLogout}
        />
      );
    }

    if (currentScreen === "favorites") {
      return (
        <FavoritesScreen
          favorites={favorites}
          onViewBusiness={openBusiness}
          onToggleFavorite={toggleFavorite}
          onNavigate={navigateTo}
        />
      );
    }

    if (currentScreen === "map") {
      return (
        <MapScreen
          onNavigate={navigateTo}
          onViewBusiness={openBusiness}
        />
      );
    }

    if (currentScreen === "events") {
      return <EventsScreen onNavigate={navigateTo} />;
    }

    if (currentScreen === "submit") {
      return <SubmitBusinessScreen onNavigate={navigateTo} />;
    }

    if (currentScreen === "details" && selectedBusiness) {
      return (
        <BusinessDetailsScreen
          business={selectedBusiness}
          onBack={goBack}
          onViewReviews={() => navigateTo("reviews")}
        />
      );
    }

    if (currentScreen === "reviews" && selectedBusiness) {
      return (
        <View style={styles.container}>
          <View style={styles.reviewsHeader}>
            <TouchableOpacity
              onPress={goBack}
              accessibilityRole="button"
            >
              <Text style={styles.reviewsBackText}>
                ← Back to Business
              </Text>
            </TouchableOpacity>

            <Text style={styles.reviewsBusinessName}>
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

    return (
      <SearchScreen
        onViewBusiness={openBusiness}
        onNavigate={navigateTo}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    );
=======
>>>>>>> origin/dev
  }

  return (
    <View style={styles.container}>
      {renderScreen()}

      {showFloatingBackButton && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons
            name="arrow-back"
            size={20}
            color="#ffffff"
          />

          <Text style={styles.backButtonText}>
            Back
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  mapContainer: {
    flex: 1,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  backButton: {
    position: "absolute",
    top: 55,
    left: 18,
    zIndex: 999,
    elevation: 5,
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