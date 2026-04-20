import React from "react";
import { View, Text, FlatList, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRideStore, RideHistoryItem } from "../../src/store/rideStore";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function HistoryScreen() {
  const { history } = useRideStore();
  
  const bestRide = [...history].sort((a, b) => b.distance - a.distance)[0];

  const renderRideItem = ({ item }: { item: RideHistoryItem }) => {
    const isBest = item.id === bestRide?.id;
    const date = new Date(item.date);
    
    return (
      <TouchableOpacity 
        activeOpacity={0.8}
        className="bg-surface-frame mb-5 rounded-[32px] p-6 flex-row items-center overflow-hidden border border-on-surface/5"
      >
        {isBest && (
          <View className="absolute top-0 left-0 bottom-0 w-1.5 bg-active" />
        )}
        <View className="flex-1">
          <View className="flex-row items-center mb-1">
            <Text className="text-on-surface text-xl font-black italic uppercase mr-3 leading-tight">{item.name}</Text>
            {isBest && (
              <View className="bg-active/10 px-2 py-0.5 rounded-full border border-active/20">
                <Text className="text-active text-[8px] font-black uppercase">Personal Best</Text>
              </View>
            )}
          </View>
          <Text className="text-muted text-[10px] font-black uppercase tracking-[3px]">
            {date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
          </Text>
          
          <View className="flex-row mt-6">
            <View className="mr-8">
              <Text className="text-on-surface font-black text-xl italic">{item.distance} <Text className="text-active text-[10px] uppercase italic">km</Text></Text>
              <Text className="text-muted text-[9px] font-bold uppercase tracking-widest mt-1">Total dist</Text>
            </View>
            <View className="mr-8">
              <Text className="text-on-surface font-black text-xl italic">{Math.floor(item.duration / 60)} <Text className="text-active text-[10px] uppercase italic">min</Text></Text>
              <Text className="text-muted text-[9px] font-bold uppercase tracking-widest mt-1">Active time</Text>
            </View>
            <View>
              <Text className="text-on-surface font-black text-xl italic">{item.avgSpeed} <Text className="text-active text-[10px] uppercase italic">km/h</Text></Text>
              <Text className="text-muted text-[9px] font-bold uppercase tracking-widest mt-1">Avg velocity</Text>
            </View>
          </View>
        </View>
        
        <Ionicons name="chevron-forward" size={18} color="var(--color-muted)" />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-surface-road" edges={['top']}>
      <View className="flex-1 px-5 pt-6">
        <View className="mb-10">
          <Text className="text-muted text-[10px] font-black uppercase tracking-[5px] mb-1">CycleFit</Text>
          <Text className="text-on-surface text-4xl font-black tracking-tighter uppercase italic">Logbook</Text>
        </View>

        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={renderRideItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
          ListEmptyComponent={
            <View className="flex-1 items-center justify-center py-24 opacity-40">
              <Ionicons name="bicycle-outline" size={80} color="var(--color-muted)" />
              <Text className="text-muted mt-6 font-black uppercase tracking-[4px] text-center text-[10px]">
                No tracking data found{"\n"}Session required
              </Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}
