import React, { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Polyline, Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { useRideStore } from "../store/rideStore";
import { useColorScheme } from "nativewind";

interface LiveRouteMapProps {
  className?: string;
}

export const LiveRouteMap: React.FC<LiveRouteMapProps> = ({ className = "" }) => {
  const { currentRide } = useRideStore();
  const { colorScheme } = useColorScheme();
  const mapRef = useRef<MapView>(null);
  
  const isDark = colorScheme === "dark";
  const path = currentRide.path;
  const lastPoint = path[path.length - 1];

  // Auto-follow location
  useEffect(() => {
    if (lastPoint && mapRef.current) {
      mapRef.current.animateToRegion({
        latitude: lastPoint.latitude,
        longitude: lastPoint.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      }, 1000);
    }
  }, [lastPoint]);

  return (
    <View className={`rounded-[32px] overflow-hidden border border-on-surface/5 ${className}`}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={StyleSheet.absoluteFill}
        customMapStyle={isDark ? darkMapStyle : []}
        showsUserLocation={false}
        initialRegion={lastPoint ? {
          latitude: lastPoint.latitude,
          longitude: lastPoint.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        } : undefined}
      >
        {path.length > 1 && (
          <Polyline
            coordinates={path}
            strokeColor={isDark ? "#b3f72a" : "#476800"}
            strokeWidth={4}
            lineJoin="round"
            lineCap="round"
          />
        )}
        
        {lastPoint && (
          <Marker
            coordinate={{
              latitude: lastPoint.latitude,
              longitude: lastPoint.longitude,
            }}
          >
            <View className="w-5 h-5 bg-active rounded-full border-2 border-white shadow-lg" />
          </Marker>
        )}
      </MapView>
    </View>
  );
};

const darkMapStyle = [
  {
    "elementType": "geometry",
    "stylers": [{ "color": "#212121" }]
  },
  {
    "elementType": "labels.icon",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "elementType": "labels.text.fill",
    "stylers": [{ "color": "#757575" }]
  },
  {
    "elementType": "labels.text.stroke",
    "stylers": [{ "color": "#212121" }]
  },
  {
    "featureType": "administrative",
    "elementType": "geometry",
    "stylers": [{ "color": "#757575" }]
  },
  {
    "featureType": "landscape",
    "elementType": "geometry",
    "stylers": [{ "color": "#212121" }]
  },
  {
    "featureType": "road",
    "elementType": "geometry.fill",
    "stylers": [{ "color": "#2c2c2c" }]
  },
  {
    "featureType": "water",
    "elementType": "geometry",
    "stylers": [{ "color": "#000000" }]
  }
];
