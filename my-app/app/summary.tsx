import React, { useMemo } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRideStore, RideHistoryItem } from "../src/store/rideStore";
import { MetricCard } from "../src/components/MetricCard";
import { PrimaryButton } from "../src/components/PrimaryButton";
import { SectionCard } from "../src/components/SectionCard";
import { LiveRouteMap } from "../src/components/LiveRouteMap";
import { useColorScheme } from "nativewind";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function SummaryScreen() {
  const router = useRouter();
  const { currentRide, addRideToHistory, resetRide } = useRideStore();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  // Calculate final duration for summary
  const finalDuration = useMemo(() => {
    return Math.floor(currentRide.accumulatedTime);
  }, [currentRide.accumulatedTime]);

  const finalAvgSpeed = useMemo(() => {
    if (finalDuration <= 0) return "0.0";
    return (currentRide.distance / (finalDuration / 3600)).toFixed(1);
  }, [currentRide.distance, finalDuration]);

  const handleSave = () => {
    const newRide: RideHistoryItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: `Session ${new Date().toLocaleDateString('en-GB')}`,
      distance: parseFloat(currentRide.distance.toFixed(2)),
      duration: finalDuration,
      calories: Math.round(currentRide.calories),
      date: new Date().toISOString(),
      avgSpeed: parseFloat(finalAvgSpeed),
      maxSpeed: parseFloat(currentRide.maxSpeed.toFixed(1)),
      path: currentRide.path,
    };
    addRideToHistory(newRide);
    resetRide();
    router.replace("/(tabs)");
  };

  const handleDiscard = () => {
    resetRide();
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView className="flex-1 bg-surface-road" edges={['top']}>
      <ScrollView className="flex-1 px-5 pt-8" showsVerticalScrollIndicator={false}>
        <View className="items-center mb-12">
          <View className="w-24 h-24 bg-active rounded-full items-center justify-center mb-8 shadow-xl shadow-active/20">
            <Ionicons name="checkmark-sharp" size={56} color={isDark ? "#0e0e0e" : "white"} />
          </View>
          <Text className="text-on-surface text-4xl font-black tracking-tighter text-center uppercase italic leading-tight">
            Session{"\n"}Encrypted
          </Text>
          <Text className="text-active text-[10px] font-black uppercase tracking-[5px] mt-4">Apex Registry Updated</Text>
        </View>

        {/* Primary Stat Cluster */}
        <View className="bg-surface-frame p-10 rounded-[40px] items-center mb-10 border border-on-surface/5 shadow-sm">
          <Text className="text-muted text-[10px] font-black uppercase tracking-[8px] mb-4">Total Coverage</Text>
          <View className="flex-row items-baseline">
            <Text className="text-on-surface text-8xl font-black italic tracking-tighter">{currentRide.distance.toFixed(2)}</Text>
            <Text className="text-active text-2xl font-black ml-3 italic">KM</Text>
          </View>
        </View>

        {/* Map Preview */}
        <SectionCard title="Route Trajectory">
          <View className="h-64 w-full">
            <LiveRouteMap className="flex-1" />
          </View>
        </SectionCard>

        {/* Stats Registry Grid */}
        <View className="flex-row flex-wrap justify-between mt-6">
          <MetricCard 
            label="Total duration" 
            value={Math.floor(finalDuration / 60)} 
            unit="min" 
            className="w-[48%] mb-4" 
          />
          <MetricCard 
            label="Avg velocity" 
            value={finalAvgSpeed} 
            unit="km/h" 
            className="w-[48%] mb-4" 
          />
          <MetricCard 
            label="Max velocity" 
            value={currentRide.maxSpeed.toFixed(1)} 
            unit="km/h" 
            className="w-[48%] mb-4" 
          />
          <MetricCard 
            label="Calories" 
            value={Math.round(currentRide.calories)} 
            unit="kcal" 
            className="w-[48%] mb-4" 
          />
        </View>

        {/* Action Protocol */}
        <View className="mt-6 mb-12">
          <PrimaryButton title="Commit to History" onPress={handleSave} className="mb-4" />
          <TouchableOpacity 
            onPress={handleDiscard}
            className="h-16 items-center justify-center rounded-[24px] border border-red-500/20 bg-red-500/5 active:bg-red-500/10"
          >
            <Text className="text-red-500 font-black uppercase tracking-widest text-[11px]">Purge Data</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
