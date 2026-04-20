import React from "react";
import { View, Text } from "react-native";

interface SectionCardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  rightAction?: React.ReactNode;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  title,
  children,
  className = "",
  rightAction,
}) => {
  return (
    <View className={`mb-8 ${className}`}>
      {(title || rightAction) && (
        <View className="flex-row justify-between items-center mb-4 px-2">
          {title && (
            <Text className="text-muted text-[10px] font-black uppercase tracking-[3px]">
              {title}
            </Text>
          )}
          {rightAction}
        </View>
      )}
      <View className="bg-surface-frame rounded-[32px] overflow-hidden p-6">
        {children}
      </View>
    </View>
  );
};
