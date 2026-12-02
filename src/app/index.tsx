import React, { useContext } from 'react';
import { Redirect } from 'expo-router';
import { AuthContext } from '../context/AuthContext';

export default function Index() {
  const { user, isLoading } = useContext(AuthContext);
  if (isLoading) return null;
  return <Redirect href={user ? '/Home' : '/Login'} />;
}
