import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';

const tabs = [
  { name: 'Home', label: 'Início', icon: 'home-outline' },
  { name: 'Categories', label: 'Categorias', icon: 'grid-outline' },
  { name: 'Cart', label: 'Sacola', icon: 'bag-handle-outline' },
  { name: 'Orders', label: 'Pedidos', icon: 'receipt-outline' },
  { name: 'Profile', label: 'Perfil', icon: 'person-outline' },
] as const;

export default function TabLayout() {
  const { colors } = useTheme();
  return (
    <Tabs initialRouteName="Home" screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.textLight, tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border } }}>
      {tabs.map(tab => <Tabs.Screen key={tab.name} name={tab.name} options={{ tabBarLabel: tab.label, tabBarIcon: ({ color, size }) => <Ionicons name={tab.icon} color={color} size={size} /> }} />)}
    </Tabs>
  );
}
