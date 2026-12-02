import React from 'react';
import { router, useLocalSearchParams } from 'expo-router';

const paths: Record<string, string> = {
  Main: '/Home', Home: '/Home', Categories: '/Categories', Cart: '/Cart',
  Orders: '/Orders', Profile: '/Profile', Splash: '/', Login: '/Login',
  Register: '/Register', ProductDetails: '/ProductDetails', Search: '/Search',
  Favorites: '/Favorites', Checkout: '/Checkout', OrderSuccess: '/OrderSuccess',
};

function destination(name: string, params: Record<string, string> = {}) {
  const { screen, ...query } = params;
  return { pathname: paths[screen || name] || '/', params: query };
}

// Keeps existing screens compatible while Expo Router owns navigation.
const navigation = {
  navigate: (name: string, params?: Record<string, string>) => router.navigate(destination(name, params)),
  replace: (name: string, params?: Record<string, string>) => router.replace(destination(name, params)),
  goBack: () => router.canGoBack() ? router.back() : router.replace('/Home'),
  getParent: () => navigation,
};

export function routeScreen(Screen: React.ComponentType<any>) {
  return function RouteScreen() {
    const params = useLocalSearchParams();
    return <Screen navigation={navigation} route={{ params }} />;
  };
}
