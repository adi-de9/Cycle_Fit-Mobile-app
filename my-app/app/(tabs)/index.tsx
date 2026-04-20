import { Link } from "expo-router";
import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MetricCard } from "../../src/components/MetricCard";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { SectionCard } from "../../src/components/SectionCard";
import { useRideStore } from "../../src/store/rideStore";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function HomeScreen() {
  const router = useRouter();
  const { history, startRide } = useRideStore();
  const lastRide = history[0];

  const handleStartRide = () => {
    startRide();
    router.push("/(tabs)/ride");
  };

  return (
    <SafeAreaView className="flex-1 bg-surface-road" edges={['top']}>
      <ScrollView className="flex-1 px-5 pt-6">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-10">
          <View className="flex-row items-center">
            <Image 
              source={require("../../assets/images/logo.png")} 
              style={{ width: 44, height: 44 }}
              resizeMode="contain"
            />
            <View className="ml-4">
              <Text className="text-muted text-[10px] font-black uppercase tracking-[3px] mb-[-2px]">CycleFit</Text>
              <Text className="text-on-surface text-3xl font-black tracking-tighter uppercase italic">Cockpit</Text>
            </View>
          </View>
          <TouchableOpacity className="w-14 h-14 bg-surface-dashboard rounded-full items-center justify-center border border-on-surface/5">
            <Ionicons name="settings-outline" size={24} color="var(--on-surface)" />
          </TouchableOpacity>
        </View>

        {/* Big CTA */}
        <View className="mb-12">
          <PrimaryButton 
            title="Launch Session" 
            onPress={handleStartRide} 
            icon={<Ionicons name="flash" size={22} color="currentColor" className="text-white dark:text-[#0e0e0e]" />}
          />
        </View>

        {/* Today's Overview */}
        <SectionCard title="Live Session Metrics">
          <View className="flex-row justify-between">
            <MetricCard label="Total dist" value="12.4" unit="km" className="flex-1 mr-3" />
            <MetricCard label="Active time" value="45" unit="m" className="flex-1" />
          </View>
          <View className="mt-4">
            <MetricCard label="Energy burn" value="420" unit="kcal" />
          </View>
        </SectionCard>

        {/* Last Ride */}
        {lastRide && (
          <SectionCard 
            title="Last Ride" 
            rightAction={
              <TouchableOpacity onPress={() => router.push("/(tabs)/history")}>
                <Text className="text-accent text-xs font-bold uppercase">View All</Text>
              </TouchableOpacity>
            }
          >
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white text-xl font-bold">{lastRide.name}</Text>
                <Text className="text-muted text-xs uppercase font-medium">{new Date(lastRide.date).toLocaleDateString()}</Text>
              </View>
              <View className="items-end">
                <Text className="text-accent text-2xl font-bold">{lastRide.distance} <Text className="text-xs text-muted">KM</Text></Text>
                <Text className="text-muted text-xs uppercase font-medium">{Math.floor(lastRide.duration / 60)} MINS</Text>
              </View>
            </View>
          </SectionCard>
        )}
        
        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}


