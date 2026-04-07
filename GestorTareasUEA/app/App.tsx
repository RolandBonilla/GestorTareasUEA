import React from 'react';
import { AppProvider } from './src/context/TaskContext';
import AppNavigator from './src/navigation/AppNavigator';
import { StatusBar } from 'expo-status-bar';
import tw from 'twrnc';

export default function App() {
  return (
    <AppProvider>
      <View style={tw`flex-1`}>
        <StatusBar style="auto" />
        <AppNavigator />
      </View>
    </AppProvider>
  );
}