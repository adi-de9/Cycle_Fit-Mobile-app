import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRideStore } from "../../src/store/rideStore";
import { MetricCard } from "../../src/components/MetricCard";
import { RideControls } from "../../src/components/RideControls";
import { LiveRouteMap } from "../../src/components/LiveRouteMap";
import { useRideTracking } from "../../src/hooks/useRideTracking";
import Ionicons from "@expo/vector-icons/Ionicons";
import { PrimaryButton } from "@/src/components/PrimaryButton";

export default function RideScreen() {
  const router = useRouter();
  const { 
    isTracking,
    isPaused, 
    currentRide, 
    startRide,
    pauseRide, 
    resumeRide, 
    stopRide,
  } = useRideStore();
  
  const { errorMsg, isSearching } = useRideTracking();
  const [liveDuration, setLiveDuration] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTracking && !isPaused && currentRide.lastStartTime) {
      interval = setInterval(() => {
        const now = Date.now();
        const elapsedSinceLastStart = (now - currentRide.lastStartTime!) / 1000;
        setLiveDuration(Math.floor(currentRide.accumulatedTime + elapsedSinceLastStart));
      }, 1000);
    } else {
      setLiveDuration(Math.floor(currentRide.accumulatedTime));
    }
    return () => clearInterval(interval);
  }, [isTracking, isPaused, currentRide.lastStartTime, currentRide.accumulatedTime]);

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${h > 0 ? h + ':' : ''}${m < 10 && h > 0 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (!isTracking) {
    return (
      <SafeAreaView className="flex-1 bg-surface-road" edges={['top']}>
        <View className="flex-1 items-center justify-center px-8">
          <View className="mb-12 items-center">
            <View className="w-32 h-32 bg-active/10 rounded-full items-center justify-center mb-8 border border-active/20">
              <Ionicons name="bicycle" size={64} color="var(--color-active)" />
            </View>
            <Text className="text-on-surface text-5xl font-black italic uppercase tracking-tighter text-center">
              System Ready
            </Text>
            <Text className="text-muted text-[10px] font-black uppercase tracking-[5px] mt-4 text-center">
              Awaiting session launch
            </Text>
          </View>
          <PrimaryButton title="Launch Session" onPress={startRide} icon={<Ionicons name="flash" size={24} color="white" />} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View className="flex-1 bg-surface-road">
      {/* Top Map Section (Hero) */}
      <View className="flex-[1.2] relative">
        <LiveRouteMap className="flex-1 rounded-none border-0" />
        
        {/* Status & Timer Overlay */}
        <SafeAreaView className="absolute inset-x-0 top-0 pointer-events-none" edges={['top']}>
          <View className="flex-row justify-between items-start px-6 pt-2">
            <View className="bg-surface-lowest/80 px-4 py-2 rounded-full border border-on-surface/5 backdrop-blur-md">
              <View className="flex-row items-center">
                <View className={`w-1.5 h-1.5 rounded-full ${isSearching ? 'bg-orange-500' : 'bg-active'} mr-2`} />
                <Text className="text-on-surface text-[10px] font-black uppercase tracking-[2px]">
                  {errorMsg ? 'GPS Error' : (isSearching ? 'Searching...' : 'GPS Live')}
                </Text>
              </View>
            </View>
            
            <View className="bg-surface-lowest/80 px-5 py-2 rounded-full border border-on-surface/5 backdrop-blur-md">
              <Text className="text-on-surface text-2xl font-black italic tracking-widest tabular-nums">
                {formatTime(liveDuration)}
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </View>

      {/* Stats Dashboard Section */}
      <View className="flex-1 bg-surface-dashboard rounded-t-[48px] -mt-12 border-t border-on-surface/10 shadow-2xl">
        <ScrollView className="flex-1 px-6 pt-10" showsVerticalScrollIndicator={false}>
          {/* Main Velocity Gauge */}
          <View className="items-center mb-8">
            <Text className="text-muted text-[10px] font-black uppercase tracking-[8px] mb-1">Current Velocity</Text>
            <View className="flex-row items-baseline">
              <Text className="text-on-surface text-8xl font-black italic tracking-tighter tabular-nums">
                {Math.floor(currentRide.speed)}
              </Text>
              <Text className="text-active text-xl font-black ml-2 italic">KM/H</Text>
            </View>
          </View>

          {/* Secondary Stats Grid */}
          <View className="flex-row justify-between mb-6">
            <MetricCard 
              label="Coverage" 
              value={currentRide.distance.toFixed(2)} 
              unit="km" 
              className="flex-1 mr-3" 
            />
            <MetricCard 
              label="Avg Speed" 
              value={liveDuration > 0 ? (currentRide.distance / (liveDuration / 3600)).toFixed(1) : "0.0"} 
              unit="km/h" 
              className="flex-1" 
            />
          </View>

          <View className="flex-row justify-between mb-2">
            <MetricCard 
              label="Energy Burn" 
              value={Math.round(currentRide.calories).toString()} 
              unit="kcal" 
              className="flex-1 mr-3" 
            />
            <MetricCard 
              label="Peak Speed" 
              value={currentRide.maxSpeed.toFixed(1)} 
              unit="km/h" 
              className="flex-1" 
            />
          </View>

          <View className="h-32" />
        </ScrollView>

        {/* Floating Controls */}
        <View className="absolute bottom-6 inset-x-0 items-center">
          <RideControls 
            isPaused={isPaused} 
            onPause={pauseRide} 
            onResume={resumeRide} 
            onStop={() => {
              stopRide();
              router.replace("/summary");
            }} 
          />
        </View>
      </View>
    </View>
  );
}
