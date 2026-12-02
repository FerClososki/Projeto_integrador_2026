import React, { useContext } from 'react';
import { Redirect, Stack } from 'expo-router';
import { AuthContext } from '../../context/AuthContext';

export default function ShopLayout() {
  const { user, isLoading } = useContext(AuthContext);
  if (isLoading) return null;
  if (!user) return <Redirect href="/Login" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
