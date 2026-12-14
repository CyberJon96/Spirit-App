import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import type { NativeColorValue } from 'react-native';

function iconTint(color: string | number | NativeColorValue | null | undefined): string | NativeColorValue {
  return typeof color === 'number' || color == null ? '#666' : color;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1a1a1a',
          borderTopColor: '#333',
        },
        tabBarActiveTintColor: '#9f7aea',
        tabBarInactiveTintColor: '#666',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="home" size={size} color={iconTint(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'AI Sage',
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="chatbubbles" size={size} color={iconTint(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="meditate"
        options={{
          title: 'Meditate',
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="leaf" size={size} color={iconTint(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="track"
        options={{
          title: 'Track',
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="timer" size={size} color={iconTint(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="person" size={size} color={iconTint(color)} />
          ),
        }}
      />
    </Tabs>
  );
}
