import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { useColorScheme } from "nativewind";
import '../global.css';

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  
  return (
    <View key={colorScheme} className={`flex-1 bg-surface-road ${colorScheme === 'dark' ? 'dark' : ''}`}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: 'transparent' },
        animation: 'fade_from_bottom',
      }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="summary" options={{ presentation: 'card' }} />
      </Stack>
    </View>
  );
}
