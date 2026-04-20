import React from "react";
import { View, Text } from "react-native";

interface StatPillProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
  className?: string;
}

export const StatPill: React.FC<StatPillProps> = ({
  label,
  value,
  icon,
  className = "",
}) => {
  return (
    <View className={`flex-row items-center bg-surface-dashboard px-4 py-2 rounded-full border border-on-surface/5 ${className}`}>
      {icon && <View className="mr-2">{icon}</View>}
      <View>
        <Text className="text-muted text-[8px] uppercase font-black tracking-widest leading-tight">{label}</Text>
        <Text className="text-on-surface text-sm font-black italic uppercase leading-tight">{value}</Text>
      </View>
    </View>
  );
};
