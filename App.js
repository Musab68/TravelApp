import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; // Tab kütüphanesi

import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import SettingsScreen from './screens/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator(); // Tab nesnesi oluşturuldu [cite: 148]

// Stack Navigasyonunu ayrı bir fonksiyon olarak tanımlıyoruz [cite: 138-145]
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      {/* Tab bar ekliyoruz. headerShown: false çift başlık oluşmasını engeller [cite: 152, 157] */}
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Explore" component={HomeStack} /> 
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}