import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import EventsScreen from "./EventsScreen";
import { apiRequest } from "../api";
import type { Business as ApiBusiness } from "../api";

interface SearchScreenProps {
  onViewBusiness: (business: ApiBusiness) => void;
  onNavigate: (screen: string) => void;
  favorites: string[];
  onToggleFavorite: (businessName: string) => void;
  submittedBusinesses?: (ApiBusiness & { rating?: number })[];
  onEditBusiness?: (business: ApiBusiness) => void;
  onDeleteBusiness?: (businessId: number | string) => void;
}

interface Business extends ApiBusiness {
  rating: number | null;
  reviews: number | null;
  ratingError: boolean;
  isSubmitted?: boolean;
}

export default function SearchScreen({
  onViewBusiness,
  onNavigate,
  favorites,
  onToggleFavorite,
  submittedBusinesses = [],
}: SearchScreenProps) {
  const [searchText, setSearchText] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("Search");
  const [allBusinesses, setAllBusinesses] = useState<Business[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadBusinesses() {
      setIsLoading(true);
      setLoadError("");
      setAllBusinesses([]);

      try {
        const businesses = await apiRequest<ApiBusiness[]>("/businesses");

        if (!Array.isArray(businesses)) {
          throw new Error(
            "The server returned an invalid business list."
          );
        }

        if (!active) return;

        setAllBusinesses(
          businesses.map((business) => ({
            ...business,
            rating: null,
            reviews: null,
            ratingError: false,
            isSubmitted: false,
          }))
        );

        const ratedBusinesses = await Promise.all(
          businesses.map(async (business): Promise<Business> => {
            try {
              const reviews = await apiRequest<
                { rating: number }[]
              >(`/businesses/${business.id}/reviews`);

              if (
                !Array.isArray(reviews) ||
                reviews.some(
                  (review) =>
                    !Number.isInteger(review.rating) ||
                    review.rating < 1 ||
                    review.rating > 5
                )
              ) {
                throw new Error("Invalid review ratings.");
              }

              const average =
                reviews.length > 0
                  ? reviews.reduce(
                      (total, review) => total + review.rating,
                      0
                    ) / reviews.length
                  : null;

              return {
                ...business,
                rating: average,
                reviews: reviews.length,
                ratingError: false,
                isSubmitted: false,
              };
            } catch {
              return {
                ...business,
                rating: null,
                reviews: null,
                ratingError: true,
                isSubmitted: false,
              };
            }
          })
        );

        if (active) {
          setAllBusinesses(ratedBusinesses);
        }
      } catch (error) {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Could not load businesses."
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadBusinesses();

    return () => {
      active = false;
    };
  }, [reloadKey]);

  const filters = [
    "All",
    "Food",
    "Shopping",
    "Services",
    "Top Rated",
  ];

  const combinedBusinesses: Business[] = [
    ...submittedBusinesses.map((business) => ({
      ...business,
      rating:
        typeof business.rating === "number"
          ? business.rating
          : null,
      reviews: 0,
      ratingError: false,
      isSubmitted: true,
    })),
    ...allBusinesses,
  ];

  const filteredBusinesses = combinedBusinesses.filter(
    (business) => {
      const matchesSearch = business.name
        .toLowerCase()
        .includes(searchText.toLowerCase());

      let matchesFilter = true;

      if (selectedFilter === "Food") {
        matchesFilter = business.category === "Food";
      }

      if (selectedFilter === "Shopping") {
        matchesFilter = business.category === "Shopping";
      }

      if (selectedFilter === "Services") {
        matchesFilter = business.category === "Services";
      }

      if (selectedFilter === "Top Rated") {
        matchesFilter =
          business.rating !== null && business.rating >= 4.8;
      }

      return matchesSearch && matchesFilter;
    }
  );

  function getBusinessIcon(category: string | null) {
    if (category === "Food") return "restaurant-outline";
    if (category === "Shopping") return "bag-outline";
    return "sparkles-outline";
  }

  return (
    <View style={styles.screen}>
      {activeTab === "Events" ? (
        <EventsScreen
          onNavigate={onNavigate}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.logo}>POPMAP</Text>

          <Text style={styles.heading}>
            Find your new local favorite.
          </Text>

          <View style={styles.searchBar}>
            <Ionicons
              name="search-outline"
              size={20}
              color="#777"
            />

            <TextInput
              style={styles.searchInput}
              placeholder="Search local businesses"
              placeholderTextColor="#999"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScroll}
          >
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterButton,
                  selectedFilter === filter &&
                    styles.activeFilterButton,
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterText,
                    selectedFilter === filter &&
                      styles.activeFilterText,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.sectionTitle}>
            Nearby places
          </Text>

          {isLoading && (
            <Text>Loading businesses and ratings...</Text>
          )}

          {!!loadError && (
            <View>
              <Text accessibilityRole="alert">
                {loadError}
              </Text>

              <TouchableOpacity
                accessibilityRole="button"
                onPress={() =>
                  setReloadKey((value) => value + 1)
                }
              >
                <Text
                  style={{
                    color: "#ff6b21",
                    paddingVertical: 12,
                  }}
                >
                  Retry
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {filteredBusinesses.map((business) => {
            const isFavorite = favorites.includes(
              `business:${business.id}`
            );

            return (
              <View
                style={styles.businessCard}
                key={business.id}
              >
                <View style={styles.cardTop}>
                  <View style={styles.businessInfo}>
                    <View style={styles.iconBox}>
                      <Ionicons
                        name={
                          getBusinessIcon(
                            business.category
                          ) as any
                        }
                        size={23}
                        color="#ff6b21"
                      />
                    </View>

                    <View style={styles.textContainer}>
                      <View style={styles.nameRow}>
                        <Text style={styles.businessName}>
                          {business.name}
                        </Text>

                        {business.isSubmitted && (
                          <View style={styles.yourBusinessBadge}>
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

                      <Text style={styles.businessDetails}>
                        {business.category ||
                          "Uncategorized"}{" "}
                        · {business.location}
                      </Text>

                      <View style={styles.ratingRow}>
                        <Ionicons
                          name={
                            business.rating === null
                              ? "star-outline"
                              : "star"
                          }
                          size={15}
                          color="#ff6b21"
                        />

                        <Text style={styles.rating}>
                          {business.ratingError
                            ? "Rating unavailable"
                            : business.reviews === null
                              ? "Loading rating..."
                              : business.reviews === 0
                                ? "No reviews yet"
                                : `${business.rating?.toFixed(
                                    1
                                  )} / 5 (${business.reviews})`}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={() =>
                      onToggleFavorite(
                        `business:${business.id}`
                      )
                    }
                  >
                    <Ionicons
                      name={
                        isFavorite
                          ? "heart"
                          : "heart-outline"
                      }
                      size={24}
                      color={
                        isFavorite
                          ? "#ff6b21"
                          : "#777"
                      }
                    />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={styles.viewButton}
                  onPress={() =>
                    onViewBusiness(business)
                  }
                >
                  <Text style={styles.viewButtonText}>
                    View Business
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={16}
                    color="#ffffff"
                  />
                </TouchableOpacity>
              </View>
            );
          })}

          {!isLoading &&
            !loadError &&
            filteredBusinesses.length === 0 && (
              <Text style={styles.noResults}>
                No businesses found.
              </Text>
            )}

          <View style={styles.bottomSpace} />
        </ScrollView>
      )}

      <View style={styles.nav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => onNavigate("map")}
        >
          <Ionicons
            name="map-outline"
            size={22}
            color="#999"
          />
          <Text style={styles.navText}>Map</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab("Search")}
        >
          <View
            style={
              activeTab === "Search"
                ? styles.activeNavIcon
                : undefined
            }
          >
            <Ionicons
              name="search"
              size={20}
              color={
                activeTab === "Search"
                  ? "#ff6b21"
                  : "#999"
              }
            />
          </View>

          <Text
            style={
              activeTab === "Search"
                ? styles.activeNavText
                : styles.navText
            }
          >
            Search
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => onNavigate("favorites")}
        >
          <Ionicons
            name="heart-outline"
            size={22}
            color="#999"
          />
          <Text style={styles.navText}>
            Favorites
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab("Events")}
        >
          <View
            style={
              activeTab === "Events"
                ? styles.activeNavIcon
                : undefined
            }
          >
            <Ionicons
              name="calendar-outline"
              size={20}
              color={
                activeTab === "Events"
                  ? "#ff6b21"
                  : "#999"
              }
            />
          </View>

          <Text
            style={
              activeTab === "Events"
                ? styles.activeNavText
                : styles.navText
            }
          >
            Events
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => onNavigate("profile")}
        >
          <Ionicons
            name="person-outline"
            size={22}
            color="#999"
          />
          <Text style={styles.navText}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fbf8f3",
  },

  scrollView: {
    flex: 1,
  },

  content: {
    paddingTop: 55,
    paddingHorizontal: 20,
  },

  logo: {
    fontSize: 13,
    fontWeight: "800",
    color: "#ff6b21",
    letterSpacing: 2,
    marginBottom: 8,
  },

  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#171717",
  },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ece8e2",
    borderRadius: 14,
    marginTop: 20,
    paddingHorizontal: 14,
    height: 52,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    marginLeft: 9,
    color: "#222",
  },

  filterScroll: {
    marginTop: 15,
    marginBottom: 20,
    flexGrow: 0,
  },

  filterButton: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e9e4dd",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 22,
    marginRight: 8,
  },

  activeFilterButton: {
    backgroundColor: "#ff6b21",
    borderColor: "#ff6b21",
  },

  filterText: {
    fontSize: 13,
    color: "#555",
    fontWeight: "600",
  },

  activeFilterText: {
    color: "white",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 12,
    color: "#171717",
  },

  businessCard: {
    backgroundColor: "#ffffff",
    borderRadius: 17,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  businessInfo: {
    flexDirection: "row",
    flex: 1,
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#fff1e8",
    justifyContent: "center",
    alignItems: "center",
  },

  textContainer: {
    marginLeft: 13,
    flex: 1,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },

  businessName: {
    fontSize: 17,
    fontWeight: "800",
    color: "#171717",
  },

  yourBusinessBadge: {
    backgroundColor: "#fff1e8",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
    marginLeft: 7,
  },

  yourBusinessBadgeText: {
    color: "#ff6b21",
    fontSize: 9,
    fontWeight: "800",
  },

  businessDetails: {
    marginTop: 3,
    fontSize: 13,
    color: "#777777",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  rating: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: "600",
    color: "#444444",
  },

  viewButton: {
    height: 39,
    backgroundColor: "#151515",
    borderRadius: 20,
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  viewButtonText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "700",
    marginRight: 6,
  },

  noResults: {
    textAlign: "center",
    marginTop: 20,
    color: "#777",
  },

  bottomSpace: {
    height: 90,
  },

  nav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 78,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#eeeeee",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 8,
  },

  navItem: {
    width: 70,
    alignItems: "center",
    justifyContent: "center",
  },

  navText: {
    fontSize: 11,
    color: "#999999",
    marginTop: 4,
  },

  activeNavIcon: {
    width: 34,
    height: 28,
    borderRadius: 15,
    backgroundColor: "#fff1e8",
    justifyContent: "center",
    alignItems: "center",
  },

  activeNavText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#ff6b21",
    marginTop: 3,
  },
});