import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface LocationPoint {
  latitude: number;
  longitude: number;
  timestamp: number;
  accuracy?: number;
}

export interface RideHistoryItem {
  id: string;
  name: string;
  distance: number;
  duration: number;
  calories: number;
  date: string;
  avgSpeed: number;
  maxSpeed: number;
  path: LocationPoint[];
}

interface RideState {
  isTracking: boolean;
  isPaused: boolean;
  
  // Active Ride Data
  currentRide: {
    speed: number;
    distance: number;
    duration: number; // calculated live
    calories: number;
    avgSpeed: number;
    maxSpeed: number;
    path: LocationPoint[];
    startTime: number | null;
    lastStartTime: number | null;
    accumulatedTime: number; // seconds from previous segments
  };
  
  history: RideHistoryItem[];
  
  // Actions
  startRide: () => void;
  pauseRide: () => void;
  resumeRide: () => void;
  stopRide: () => void;
  resetRide: () => void;
  addLocation: (point: LocationPoint, distanceDelta: number, currentSpeed: number, caloriesDelta: number) => void;
  addRideToHistory: (ride: RideHistoryItem) => void;
  updateLiveMetrics: (speed: number, distance: number, calories: number) => void;
}

const INITIAL_RIDE_STATE = {
  speed: 0,
  distance: 0,
  duration: 0,
  calories: 0,
  avgSpeed: 0,
  maxSpeed: 0,
  path: [],
  startTime: null,
  lastStartTime: null,
  accumulatedTime: 0,
};

export const useRideStore = create<RideState>()(
  persist(
    (set, get) => ({
      isTracking: false,
      isPaused: false,
      currentRide: INITIAL_RIDE_STATE,
      history: [],

      startRide: () => {
        const now = Date.now();
        set({
          isTracking: true,
          isPaused: false,
          currentRide: {
            ...INITIAL_RIDE_STATE,
            startTime: now,
            lastStartTime: now,
          },
        });
      },

      pauseRide: () => {
        const now = Date.now();
        const { currentRide } = get();
        if (currentRide.lastStartTime) {
          const segmentDuration = (now - currentRide.lastStartTime) / 1000;
          set({
            isPaused: true,
            currentRide: {
              ...currentRide,
              accumulatedTime: currentRide.accumulatedTime + segmentDuration,
              lastStartTime: null,
            },
          });
        }
      },

      resumeRide: () => {
        const now = Date.now();
        set({
          isPaused: false,
          currentRide: {
            ...get().currentRide,
            lastStartTime: now,
          },
        });
      },

      stopRide: () => {
        const { currentRide } = get();
        let finalAccumulatedTime = currentRide.accumulatedTime;
        
        if (currentRide.lastStartTime) {
          const now = Date.now();
          finalAccumulatedTime += (now - currentRide.lastStartTime) / 1000;
        }

        set({ 
          isTracking: false, 
          isPaused: false,
          currentRide: {
            ...currentRide,
            accumulatedTime: finalAccumulatedTime,
            lastStartTime: null
          }
        });
      },

      resetRide: () => {
        set({ currentRide: INITIAL_RIDE_STATE });
      },

      addLocation: (point, distanceDelta, currentSpeed, caloriesDelta) => {
        set((state) => {
          const newPath = [...state.currentRide.path, point];
          const newDistance = state.currentRide.distance + distanceDelta;
          const newMaxSpeed = Math.max(state.currentRide.maxSpeed, currentSpeed);
          const newCalories = state.currentRide.calories + caloriesDelta;
          
          return {
            currentRide: {
              ...state.currentRide,
              path: newPath,
              distance: newDistance,
              speed: currentSpeed,
              maxSpeed: newMaxSpeed,
              calories: newCalories,
            },
          };
        });
      },

      addRideToHistory: (ride) =>
        set((state) => ({
          history: [ride, ...state.history],
        })),

      updateLiveMetrics: (speed, distance, calories) =>
        set((state) => ({
          currentRide: {
            ...state.currentRide,
            speed,
            distance,
            calories,
          },
        })),
    }),
    {
      name: "cyclefit-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ history: state.history }), // Only persist history
    }
  )
);
