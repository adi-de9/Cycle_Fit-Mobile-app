import React from "react";
import { View, Text } from "react-native";

interface MetricCardProps {
  label: string;
  value: string | number;
  unit: string;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  unit,
  className = "",
}) => {
  return (
    <View className={`bg-surface-dashboard rounded-[24px] p-5 ${className}`}>
      <View className="flex-row items-baseline mb-0.5">
        <Text className="text-on-surface text-3xl font-black italic tracking-tighter">
          {value}
        </Text>
        <Text className="text-active text-[10px] font-black uppercase ml-1.5 italic">
          {unit}
        </Text>
      </View>
      <Text className="text-muted text-[9px] font-bold uppercase tracking-[1.5px]">
        {label}
      </Text>
    </View>
  );
};
