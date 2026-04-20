import { useEffect, useRef, useState } from "react";
import * as Location from "expo-location";
import { useRideStore, LocationPoint } from "../store/rideStore";
import { calculateHaversineDistance } from "../utils/haversine";

const SPEED_SMOOTHING_FACTOR = 5;
const ACCURACY_THRESHOLD = 20; // meters
const TELEPORT_THRESHOLD = 0.1; // km (100m)

export const useRideTracking = () => {
  const { 
    isTracking, 
    isPaused, 
    addLocation, 
    currentRide 
  } = useRideStore();
  
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  
  const subscription = useRef<Location.LocationSubscription | null>(null);
  const lastLocation = useRef<LocationPoint | null>(null);
  const speedHistory = useRef<number[]>([]);

  // Calculate smoothed speed
  const getSmoothedSpeed = (rawSpeed: number) => {
    speedHistory.current.push(rawSpeed);
    if (speedHistory.current.length > SPEED_SMOOTHING_FACTOR) {
      speedHistory.current.shift();
    }
    const sum = speedHistory.current.reduce((a, b) => a + b, 0);
    return sum / speedHistory.current.length;
  };

  // MET calculation based on speed (km/h)
  const getMET = (speed: number) => {
    if (speed < 10) return 4;
    if (speed < 20) return 8;
    return 10;
  };

  useEffect(() => {
    let isMounted = true;

    async function startTracking() {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      const isEnabled = await Location.hasServicesEnabledAsync();
      if (!isEnabled) {
        setErrorMsg('Location services are disabled');
        return;
      }

      setIsSearching(true);

      subscription.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 3000,
          distanceInterval: 5,
        },
        (location) => {
          if (!isMounted) return;
          
          const { latitude, longitude, speed, accuracy } = location.coords;
          const { timestamp } = location;
          const currentPoint: LocationPoint = { latitude, longitude, timestamp, accuracy: accuracy ?? undefined };

          // 1. Accuracy Filter
          if (accuracy && accuracy > ACCURACY_THRESHOLD) return;

          setIsSearching(false);

          // 2. State checks (don't record path if paused)
          if (!isTracking || isPaused) {
            lastLocation.current = currentPoint;
            return;
          }

          let distanceDelta = 0;
          let calculatedSpeed = (speed ?? 0) * 3.6; // m/s to km/h

          if (lastLocation.current) {
            // 3. Teleport Jumps Filter
            const dist = calculateHaversineDistance(
              lastLocation.current.latitude,
              lastLocation.current.longitude,
              latitude,
              longitude
            );

            const timeDiffSeconds = (timestamp - lastLocation.current.timestamp) / 1000;
            
            // If GPS speed is null, fallback to distance/time
            if (speed === null && timeDiffSeconds > 0) {
              calculatedSpeed = (dist / (timeDiffSeconds / 3600));
            }

            // Ignore jumps > 100m in a short interval (unless time justifies it)
            if (dist > TELEPORT_THRESHOLD && timeDiffSeconds < 5) return;

            distanceDelta = dist;
          }

          const smoothedSpeed = getSmoothedSpeed(calculatedSpeed);
          
          // 4. Calorie Calculation
          let caloriesDelta = 0;
          if (lastLocation.current) {
            const timeDiffSeconds = (timestamp - lastLocation.current.timestamp) / 1000;
            if (timeDiffSeconds > 0) {
              const met = getMET(smoothedSpeed);
              caloriesDelta = met * 75 * (timeDiffSeconds / 3600);
            }
          }
          
          addLocation(currentPoint, distanceDelta, smoothedSpeed, caloriesDelta);
          lastLocation.current = currentPoint;
        }
      );
    }

    if (isTracking) {
      startTracking();
    } else {
      if (subscription.current) {
        subscription.current.remove();
        subscription.current = null;
      }
      lastLocation.current = null;
      speedHistory.current = [];
    }

    return () => {
      isMounted = false;
      if (subscription.current) {
        subscription.current.remove();
      }
    };
  }, [isTracking, isPaused]);

  return { errorMsg, isSearching };
};
