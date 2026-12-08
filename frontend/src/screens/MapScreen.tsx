import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView
} from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT, Region,} from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import {getTravelDetails,TravelResults,} from '../services/routeService';

interface MapEventMarker {
  id: number;
  name: string;
  price: string;
  latitude: number;
  longitude: number;
  title: string;
  dateTime: string;
  description: string;
  category: string;
  location: string;
}
const DISTANCE_DECIMAL_PLACES = 2;
const MAP_EVENTS: MapEventMarker[] = [
  {
    id: 1,
    name: 'Acoustic Night',
    price: '$10',
    latitude: 30.4515,
    longitude: -91.1871,
    dateTime: '2026-06-15, Time: 6pm-9pm',
    title: 'Acoustic Night at Bayou Bites',
    description: 'Enjoy a night of live acoustic music at Bayou Bites. Featuring local artists and a cozy atmosphere.',
    category: 'Music',
    location: 'Bayou Bites, Baton Rouge, LA',
  },
  {
    id: 2,
    name: 'The Neighborhood Pop-Up',
    price: 'Free',
    latitude: 30.4530,
    longitude: -91.1900,
    dateTime: '2026-06-16 Time: 10am-4pm',
    title: 'The Neighborhood Pop-Up Market',
    description: 'Discover unique handmade goods and local products at The Neighborhood Pop-Up Market. Free entry for all.',
    category: 'Shopping',
    location: 'Bengal Bandits, Downtown Baton Rouge, LA',
  },
  { id: 3,
    name: 'Sunday pottery club',
    price: '$25',
    latitude: 30.4500,
    longitude: -91.1850,
    dateTime: '2026-06-17, Time: 1pm-3pm',
    title: 'Downtown Art Walk',
    description: 'Join us for pottery making and art exploration in the heart of downtown. All skill levels welcome.',
    category: 'Art',
    location: 'Downtown Baton Rouge, LA',
  },
];

const BATON_ROUGE: Region = {
  latitude: 30.4515,
  longitude: -91.1871,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function MapScreen() {
  const mapRef = useRef<MapView>(null);

  const [region, setRegion] = useState<Region>(BATON_ROUGE);
  const [locationAllowed, setLocationAllowed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [locationMessage, setLocationMessage] = useState('');
  const [selectedEvent, setSelectedEvent] =
  useState<MapEventMarker | null>(null);

  const [travelDetails, setTravelDetails] =
  useState<TravelResults | null>(null);

  const [travelLoading, setTravelLoading] =
  useState(false);

  const [travelError, setTravelError] =
  useState('');

  const routeRequestRef = useRef(0);

  useEffect(() => {
    let active = true;

    async function loadLocation() {
      try {
        const permission =
          await Location.requestForegroundPermissionsAsync();

        if (!active) return;

        if (permission.status !== 'granted') {
          setLocationMessage(
            'Location access is off. Showing Baton Rouge.'
          );
          return;
        }

        setLocationAllowed(true);

        const position = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        if (!active) return;

        const userRegion: Region = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        };

        setRegion(userRegion);
        
      } catch (error) {
        if (active) {
          setLocationMessage(
            'Unable to get your location. Showing Baton Rouge.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadLocation();

    return () => {
      active = false;
    };
  }, []);
  function closeEventDetails() {
  routeRequestRef.current++;
  setSelectedEvent(null);
  setTravelDetails(null);
  setTravelLoading(false);
  setTravelError('');
}
  async function handleMarkerPress(event: MapEventMarker) {
  const requestId = ++routeRequestRef.current;

  setSelectedEvent(event);
  setTravelDetails(null);
  setTravelError('');
  setTravelLoading(true);

  try {
    const permission =
      await Location.getForegroundPermissionsAsync();

    if (permission.status !== 'granted') {
      throw new Error(
        'Enable location access to view travel distances.'
      );
    }

    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    const results = await getTravelDetails(
      {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      },
      {
        latitude: event.latitude,
        longitude: event.longitude,
      }
    );

    if (requestId !== routeRequestRef.current) return;

    setTravelDetails(results);

    if (!results.driving && !results.walking) {
      setTravelError('Travel routes are currently unavailable.');
    }
  } catch (error) {
    if (requestId !== routeRequestRef.current) return;

    setTravelError(
      error instanceof Error
        ? error.message
        : 'Unable to calculate travel distances.'
    );
  } finally {
    if (requestId === routeRequestRef.current) {
      setTravelLoading(false);
    }
  }
}

  async function recenterMap() {
    try {
      const permission =
        await Location.getForegroundPermissionsAsync();

      if (permission.status !== 'granted') {
        Alert.alert(
          'Location Permission Needed',
          'Enable location access in your device settings.'
        );
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const newRegion: Region = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      };

      setRegion(newRegion);
      setLocationMessage('');
      mapRef.current?.animateToRegion(newRegion, 700);
    } catch (error) {
      Alert.alert(
        'Location Unavailable',
        'Could not retrieve your current location.'
      );
    }
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_DEFAULT}
        initialRegion={region}
        showsUserLocation={locationAllowed}
        showsCompass
        showsScale
        zoomEnabled
        scrollEnabled
        rotateEnabled
        pitchEnabled
        showsBuildings

        >
      {MAP_EVENTS.map((event) => (
  <Marker
    key={event.id}
    coordinate={{
      latitude: event.latitude,
      longitude: event.longitude,
    }}
    onPress={() => handleMarkerPress(event)}
    pinColor="#ff6b21"
  />
))}

      </MapView>
      {selectedEvent && (
  <View style={styles.eventPanel}>
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.panelHandle} />

      <View style={styles.eventHeader}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {selectedEvent.category.toUpperCase()}
          </Text>
        </View>

        <TouchableOpacity
          onPress={closeEventDetails}
          style={styles.closeButton}
          accessibilityLabel="Close event details"
        >
          <Ionicons name="close" size={22} color="#111827" />
        </TouchableOpacity>
      </View>

      <Text style={styles.eventTitle}>
        {selectedEvent.title}
      </Text>


      <View style={styles.infoRow}>
        <Ionicons
          name="location-outline"
          size={18}
          color="#ff6b21"
        />
        <Text style={styles.infoText}>
          {selectedEvent.location}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Ionicons
          name="calendar-outline"
          size={18}
          color="#ff6b21"
        />
        <Text style={styles.infoText}>
          {selectedEvent.dateTime}
        </Text>
      </View>

      <Text style={styles.eventPrice}>
        {selectedEvent.price}
      </Text>

      <View style={styles.separator} />

      <Text style={styles.sectionTitle}>
        Travel from your location
      </Text>

      {travelLoading ? (
        <View style={styles.travelLoading}>
          <ActivityIndicator
            size="small"
            color="#ff6b21"
          />
          <Text style={styles.infoText}>
            Calculating travel routes...
          </Text>
        </View>
      ) : travelError ? (
        <Text style={styles.travelError}>
          {travelError}
        </Text>
      ) : (
        <View style={styles.travelRow}>
          <View style={styles.travelCard}>
            <Ionicons
              name="car-outline"
              size={26}
              color="#ff6b21"
            />

            <Text style={styles.travelLabel}>
              Driving
            </Text>

            <Text style={styles.travelTime}>
              {travelDetails?.driving
                ? `${travelDetails.driving.durationMinutes} min`
                : 'Unavailable'}
            </Text>

            <Text style={styles.travelDistance}>
              {travelDetails?.driving
                ? `${travelDetails.driving.distanceMiles.toFixed(DISTANCE_DECIMAL_PLACES)} miles`
                : 'No route found'}
            </Text>
          </View>

          <View style={styles.travelCard}>
            <Ionicons
              name="walk-outline"
              size={26}
              color="#ff6b21"
            />

            <Text style={styles.travelLabel}>
              Walking
            </Text>

            <Text style={styles.travelTime}>
              {travelDetails?.walking
                ? `${travelDetails.walking.durationMinutes} min`
                : 'Unavailable'}
            </Text>

            <Text style={styles.travelDistance}>
              {travelDetails?.walking
                ? `${travelDetails.walking.distanceMiles.toFixed(DISTANCE_DECIMAL_PLACES)} miles`
                : 'No route found'}
            </Text>
          </View>
        </View>
      )}

      <Text style={styles.routingAttribution}>
        Routing by Valhalla. Map data © OpenStreetMap contributors.
        Your location is shared with the routing service to
        calculate estimated travel times and distances.
      </Text>

      <View style={styles.separator} />

      <Text style={styles.sectionTitle}>
        About this event
      </Text>
    </ScrollView>
  </View>
)}


      <TouchableOpacity
        style={styles.locationButton}
        onPress={recenterMap}
        accessibilityLabel="Recenter map to my location"
      >
        <Ionicons name="locate" size={25} color="#2563EB" />
      </TouchableOpacity>

      {loading && (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="small" color="#2563EB" />
          <Text style={styles.loadingText}>
            Finding your location...
          </Text>
        </View>
      )}

      {!!locationMessage && !loading && (
        <View style={styles.messageBox}>
          <Text style={styles.messageText}>
            {locationMessage}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  map: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
},
  locationButton: {
    position: 'absolute',
    right: 16,
    bottom: 110,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  loadingBox: {
    position: 'absolute',
    bottom: 35,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
  },
  loadingText: {
    marginLeft: 8,
    color: '#374151',
  },
  messageBox: {
    position: 'absolute',
    bottom: 35,
    left: 16,
    right: 16,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
  },
  messageText: {
    color: '#374151',
    textAlign: 'center',
  },
  eventPanel: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  maxHeight: '70%',
  backgroundColor: '#FFFFFF',
  borderTopLeftRadius: 28,
  borderTopRightRadius: 28,
  paddingHorizontal: 24,
  paddingTop: 12,
  paddingBottom: 36,
  zIndex: 10,
  elevation: 15,
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: -5,
  },
  shadowOpacity: 0.15,
  shadowRadius: 15,
},
panelHandle: {
  width: 40,
  height: 5,
  backgroundColor: '#D1D5DB',
  borderRadius: 10,
  alignSelf: 'center',
  marginBottom: 16,
},
eventHeader: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 12,
},
categoryBadge: {
  backgroundColor: '#FFF1E8',
  paddingHorizontal: 12,
  paddingVertical: 7,
  borderRadius: 20,
},
categoryText: {
  color: '#C24907',
  fontSize: 11,
  fontWeight: '800',
  letterSpacing: 1,
},
closeButton: {
  backgroundColor: '#F3F4F6',
  width: 36,
  height: 36,
  borderRadius: 18,
  alignItems: 'center',
  justifyContent: 'center',
},
eventTitle: {
  fontSize: 26,
  fontWeight: '800',
  color: '#111827',
  marginBottom: 4,
},

infoRow: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
  marginBottom: 10,
},
infoText: {
  flex: 1,
  fontSize: 14,
  color: '#6B7280',
},
eventPrice: {
  fontSize: 20,
  fontWeight: '800',
  color: '#111827',
  marginTop: 4,
},
separator: {
  height: 1,
  backgroundColor: '#E5E7EB',
  marginVertical: 18,
},
sectionTitle: {
  fontSize: 17,
  fontWeight: '700',
  color: '#111827',
  marginBottom: 12,
},
travelRow: {
  flexDirection: 'row',
  gap: 12,
},
travelCard: {
  flex: 1,
  backgroundColor: '#FAF9F6',
  borderWidth: 1,
  borderColor: '#EFECE6',
  borderRadius: 18,
  padding: 16,
},
travelLabel: {
  fontSize: 13,
  fontWeight: '600',
  color: '#6B7280',
  marginTop: 8,
},
travelTime: {
  fontSize: 22,
  fontWeight: '800',
  color: '#111827',
  marginTop: 5,
},
travelDistance: {
  fontSize: 13,
  color: '#6B7280',
  marginTop: 4,
},
travelLoading: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
  paddingVertical: 20,
},
travelError: {
  fontSize: 14,
  color: '#B45309',
  paddingVertical: 10,
},
eventDescription: {
  fontSize: 14,
  lineHeight: 22,
  color: '#6B7280',
},
routingAttribution: {
  fontSize: 11,
  color: '#6B7280',
  marginTop: 10,
  lineHeight: 16,
},
});
