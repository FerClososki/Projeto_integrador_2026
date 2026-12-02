import React, { useContext } from 'react';
import { Redirect, Stack } from 'expo-router';
import { AuthContext } from '../../context/AuthContext';

export default function AuthLayout() {
  const { user, isLoading } = useContext(AuthContext);
  if (isLoading) return null;
  if (user) return <Redirect href="/Home" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
