export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface TravelDetails {
  distanceMiles: number;
  durationMinutes: number;
}

export interface TravelResults {
  driving: TravelDetails | null;
  walking: TravelDetails | null;
}

type TravelMode = 'auto' | 'pedestrian';

const ROUTING_API = 'https://valhalla1.openstreetmap.de/route';
const SECONDS_PER_MINUTE = 60;
const REQUEST_TIMEOUT = 15000;

async function calculateRoute(
  origin: Coordinates,
  destination: Coordinates,
  mode: TravelMode
): Promise<TravelDetails> {
  const controller = new AbortController();

  const timeout = setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT
  );

  const request = {
    locations: [
      {
        lat: origin.latitude,
        lon: origin.longitude,
      },
      {
        lat: destination.latitude,
        lon: destination.longitude,
      },
    ],
    costing: mode,
    units: 'miles',
  };

  try {
    const response = await fetch(
      `${ROUTING_API}?json=${encodeURIComponent(
        JSON.stringify(request)
      )}`,
      { signal: controller.signal }
    );

    if (!response.ok) {
      throw new Error('Unable to calculate route.');
    }

    const data = await response.json();
    const summary = data.trip?.summary;

    if (
      !summary ||
      !Number.isFinite(summary.length) ||
      !Number.isFinite(summary.time)
    ) {
      throw new Error('No valid route found.');
    }

    return {
      distanceMiles: summary.length,
      durationMinutes: Math.ceil(
        summary.time / SECONDS_PER_MINUTE
      ),
    };
  } finally {
    clearTimeout(timeout);
  }
}

export async function getTravelDetails(
  origin: Coordinates,
  destination: Coordinates
): Promise<TravelResults> {
  const [driving, walking] = await Promise.all([
    calculateRoute(origin, destination, 'auto')
      .catch(() => null),

    calculateRoute(origin, destination, 'pedestrian')
      .catch(() => null),
  ]);

  return {
    driving,
    walking,
  };
}