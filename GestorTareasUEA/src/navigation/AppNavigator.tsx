import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import AppsMovilesScreen from '../screens/AppsMovilesScreen';
import RedesScreen from '../screens/RedesScreen';
// Importa BasesDatosScreen también

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#3B82F6' }}>
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} /> }}
      />
      <Tab.Screen 
        name="AppsMoviles" 
        component={AppsMovilesScreen}
        options={{ tabBarIcon: ({ color }) => <Ionicons name="phone-portrait" size={24} color={color} />, title: 'Apps Móviles' }}
      />
      <Tab.Screen 
        name="Redes" 
        component={RedesScreen}
        options={{ tabBarIcon: ({ color }) => <Ionicons name="git-network" size={24} color={color} />, title: 'Redes' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={TabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}