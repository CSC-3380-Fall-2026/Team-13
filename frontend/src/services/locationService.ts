import * as Location from 'expo-location';

const LOCATION_TIMEOUT_MS = 15000;
const MAX_CACHED_LOCATION_AGE_MS = 60000;
const REQUIRED_ACCURACY_METERS = 1000;

async function requestCurrentLocation():
  Promise<Location.LocationObject> {
  let timeout: ReturnType<typeof setTimeout> | undefined;

  try {
    return await Promise.race([
      Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      }),
      new Promise<never>((_, reject) => {
        timeout = setTimeout(() => {
          reject(new Error('Location request timed out.'));
        }, LOCATION_TIMEOUT_MS);
      }),
    ]);
  } finally {
    if (timeout !== undefined) {
      clearTimeout(timeout);
    }
  }
}

export async function getUserLocation():
  Promise<Location.LocationObject> {
  const servicesEnabled =
    await Location.hasServicesEnabledAsync();

  if (!servicesEnabled) {
    throw new Error(
      'Turn on location services in your device settings.'
    );
  }

  let permission =
    await Location.getForegroundPermissionsAsync();

  if (!permission.granted && permission.canAskAgain) {
    permission =
      await Location.requestForegroundPermissionsAsync();
  }

  if (!permission.granted) {
    throw new Error(
      'Allow Expo Go or PopMap to access your location in device settings.'
    );
  }

  try {
    return await requestCurrentLocation();
  } catch {
    const cachedLocation =
      await Location.getLastKnownPositionAsync({
        maxAge: MAX_CACHED_LOCATION_AGE_MS,
        requiredAccuracy: REQUIRED_ACCURACY_METERS,
      });

    if (cachedLocation) {
      return cachedLocation;
    }

    throw new Error(
      'Unable to retrieve your location. Please try again.'
    );
  }
}