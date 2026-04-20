import React, { useState } from "react";
import { View, Text, ScrollView, Switch, TextInput, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useColorScheme } from "nativewind";
import { SectionCard } from "../../src/components/SectionCard";
import { StatPill } from "../../src/components/StatPill";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function ProfileScreen() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const [weight, setWeight] = useState("75");
  const [isMetric, setIsMetric] = useState(true);
  const [bgTracking, setBgTracking] = useState(true);
  const [locationAlways, setLocationAlways] = useState(false);

  const isDark = colorScheme === "dark";

  return (
    <SafeAreaView className="flex-1 bg-surface-road" edges={['top']}>
      <ScrollView className="flex-1 px-5 pt-6" showsVerticalScrollIndicator={false}>
        <View className="mb-10">
          <Text className="text-muted text-[10px] font-black uppercase tracking-[5px] mb-1">CycleFit</Text>
          <Text className="text-on-surface text-4xl font-black tracking-tighter uppercase italic">Profile</Text>
        </View>

        {/* Profile Card */}
        <View className="bg-surface-frame rounded-[40px] p-8 mb-8 flex-row items-center border border-on-surface/5">
          <View className="w-20 h-20 rounded-full bg-active items-center justify-center mr-6">
            <Ionicons name="person" size={40} color={isDark ? "#0e0e0e" : "white"} />
          </View>
          <View className="flex-1">
            <Text className="text-on-surface text-2xl font-black italic uppercase tracking-tighter">Rider One</Text>
            <Text className="text-muted text-[10px] font-black tracking-[2px] uppercase mt-0.5">Apex Squad</Text>
            <View className="flex-row mt-4">
              <StatPill label="Level" value="24" className="mr-3" />
              <StatPill label="Rank" value="#12" />
            </View>
          </View>
        </View>

        {/* Display Settings */}
        <SectionCard title="System Display">
          <View className="flex-row bg-surface-dashboard/50 rounded-3xl p-2 border border-on-surface/5">
            <TouchableOpacity 
              onPress={() => setColorScheme("light")}
              className={`flex-1 flex-row items-center justify-center py-4 rounded-2xl ${!isDark ? 'bg-white' : ''}`}
            >
              <Ionicons name="sunny" size={18} color={!isDark ? "#476800" : "#c2caae"} />
              <Text className={`ml-2 text-[10px] font-black uppercase ${!isDark ? 'text-[#1a1c1e]' : 'text-muted'}`}>Light</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => setColorScheme("dark")}
              className={`flex-1 flex-row items-center justify-center py-4 rounded-2xl ${isDark ? 'bg-surface-gauge' : ''}`}
            >
              <Ionicons name="moon" size={18} color={isDark ? "#b3f72a" : "#c2caae"} />
              <Text className={`ml-2 text-[10px] font-black uppercase ${isDark ? 'text-white' : 'text-muted'}`}>Dark</Text>
            </TouchableOpacity>
          </View>
        </SectionCard>

        {/* Body Metrics */}
        <SectionCard title="Physiology Data">
          <View className="flex-row items-center justify-between py-4 mb-3 bg-surface-dashboard/50 px-6 rounded-3xl border border-on-surface/5">
            <Text className="text-on-surface font-black uppercase text-[11px] tracking-widest">Weight</Text>
            <View className="flex-row items-center">
              <TextInput
                value={weight}
                onChangeText={setWeight}
                keyboardType="numeric"
                className="text-active text-xl font-black mr-2 text-right w-16"
              />
              <Text className="text-muted text-[10px] font-black uppercase tracking-widest">{isMetric ? 'KG' : 'LBS'}</Text>
            </View>
          </View>
          <View className="flex-row items-center justify-between py-4 bg-surface-dashboard/50 px-6 rounded-3xl border border-on-surface/5">
            <Text className="text-on-surface font-black uppercase text-[11px] tracking-widest">Units</Text>
            <View className="flex-row bg-surface-road rounded-full p-1 border border-on-surface/10">
              <TouchableOpacity 
                onPress={() => setIsMetric(true)}
                className={`px-5 py-2 rounded-full ${isMetric ? 'bg-active' : ''}`}
              >
                <Text className={`text-[9px] font-black uppercase ${isMetric ? 'text-white' : 'text-muted'}`}>Metric</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => setIsMetric(false)}
                className={`px-5 py-2 rounded-full ${!isMetric ? 'bg-active' : ''}`}
              >
                <Text className={`text-[9px] font-black uppercase ${!isMetric ? 'text-white' : 'text-muted'}`}>Imp</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SectionCard>

        {/* Preferences */}
        <SectionCard title="App Protocol">
          <View className="flex-row items-center justify-between py-4 mb-3 bg-surface-dashboard/50 px-6 rounded-3xl border border-on-surface/5">
            <Text className="text-on-surface font-black uppercase text-[11px] tracking-widest">Background Sync</Text>
            <Switch
              value={bgTracking}
              onValueChange={setBgTracking}
              trackColor={{ false: "#353534", true: isDark ? "#b3f72a" : "#476800" }}
              thumbColor={isDark ? "#ffffff" : "#ffffff"}
            />
          </View>
          <View className="flex-row items-center justify-between py-4 bg-surface-dashboard/50 px-6 rounded-3xl border border-on-surface/5">
            <Text className="text-on-surface font-black uppercase text-[11px] tracking-widest">Precise Telemetry</Text>
            <Switch
              value={locationAlways}
              onValueChange={setLocationAlways}
              trackColor={{ false: "#353534", true: isDark ? "#b3f72a" : "#476800" }}
              thumbColor={isDark ? "#ffffff" : "#ffffff"}
            />
          </View>
        </SectionCard>

        {/* Logout */}
        <TouchableOpacity className="bg-red-500/10 h-16 rounded-[24px] items-center justify-center mb-12 border border-red-500/20 active:bg-red-500/20">
          <Text className="text-red-500 font-black uppercase tracking-[3px] text-[12px]">Deauthorize Device</Text>
        </TouchableOpacity>
        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
