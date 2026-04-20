import React from "react";
import { View, Text } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

interface MapPlaceholderProps {
  className?: string;
}

export const MapPlaceholder: React.FC<MapPlaceholderProps> = ({ className = "" }) => {
  return (
    <View className={`bg-surface-frame rounded-[32px] items-center justify-center overflow-hidden h-64 border border-on-surface/5 ${className}`}>
      {/* Simulation of a dynamic map grid */}
      <View className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07]">
        {[...Array(12)].map((_, i) => (
          <View key={`v-${i}`} className="absolute top-0 bottom-0 bg-on-surface w-[1px]" style={{ left: `${i * 8.33}%` }} />
        ))}
        {[...Array(12)].map((_, i) => (
          <View key={`h-${i}`} className="absolute left-0 right-0 bg-on-surface h-[1px]" style={{ top: `${i * 8.33}%` }} />
        ))}
      </View>
      
      {/* Route Trajectory Simulation */}
      <View className="w-1/2 h-20 border-l-4 border-t-4 border-active/40 rounded-tl-[60px] rotate-12 -translate-x-4" />
      
      <View className="items-center">
        <View className="w-12 h-12 bg-active/20 rounded-full items-center justify-center mb-2 border border-active/30">
          <Ionicons name="location" size={24} color="var(--color-active)" />
        </View>
        <Text className="text-muted text-[9px] font-black mt-1 uppercase tracking-[3px]">Trajectory Live</Text>
      </View>
    </View>
  );
};
