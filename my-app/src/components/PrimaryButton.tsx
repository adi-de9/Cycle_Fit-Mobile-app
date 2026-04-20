import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useColorScheme } from "nativewind";

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger";
  className?: string;
  icon?: React.ReactNode;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  className = "",
  icon,
}) => {
  const { colorScheme } = useColorScheme();
  const isPrimary = variant === "primary";
  const isDark = colorScheme === "dark";

  const gradientColors = (isDark 
    ? ["#ffffff", "#b3f72a"] // Dark mode: White to Neon
    : ["#476800", "#baff33"]) as [string, string]; // Light mode: Dark Green to Lime

  const Content = (
    <View className="flex-row items-center justify-center h-16 px-8">
      {icon && <View className="mr-3">{icon}</View>}
      <Text 
        className={`text-[13px] font-black uppercase tracking-[2px] ${
          isPrimary 
            ? (isDark ? "text-[#0e0e0e]" : "text-white") 
            : "text-on-surface"
        }`}
      >
        {title}
      </Text>
    </View>
  );

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      className={`rounded-full overflow-hidden ${className} ${
        !isPrimary ? (variant === "danger" ? "bg-red-500" : "bg-surface-gauge") : ""
      }`}
    >
      {isPrimary ? (
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {Content}
        </LinearGradient>
      ) : (
        Content
      )}
    </TouchableOpacity>
  );
};
