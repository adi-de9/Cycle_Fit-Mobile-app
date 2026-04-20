import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useColorScheme } from "nativewind";

interface RideControlsProps {
  isPaused: boolean;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export const RideControls: React.FC<RideControlsProps> = ({
  isPaused,
  onPause,
  onResume,
  onStop,
}) => {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <View 
      className="flex-row items-center justify-around w-full px-8 py-10 bg-surface-road/80 rounded-t-[40px] border-t border-on-surface/5"
    >
      {!isPaused ? (
        <TouchableOpacity
          onPress={onPause}
          className="w-20 h-20 rounded-full bg-surface-gauge items-center justify-center border border-active/30"
        >
          <Ionicons name="pause" size={32} color="var(--color-active)" />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={onResume}
          className="w-20 h-20 rounded-full bg-active items-center justify-center shadow-xl shadow-active/30"
        >
          <Ionicons name="play" size={32} color={isDark ? "#0e0e0e" : "white"} />
        </TouchableOpacity>
      )}

      <TouchableOpacity
        onPress={onStop}
        onLongPress={onStop}
        className="w-20 h-20 rounded-full bg-red-500/10 items-center justify-center border border-red-500/20"
      >
        <Ionicons name="stop" size={32} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );
};
