import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import tw from 'twrnc';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateEmail = (text: string) => /^\S+@uea\.edu\.ec$/.test(text);

  const handleLogin = async () => {
    if (!email || !password || !validateEmail(email)) {
      Alert.alert('Error', 'Correo institucional inválido o contraseña vacía');
      return;
    }
    setLoading(true);
    // Simular login
    await new Promise(r => setTimeout(r, 1500));
    await AsyncStorage.setItem('userEmail', email);
    setLoading(false);
    navigation.replace('Home');
  };

  return (
    <KeyboardAvoidingView style={tw`flex-1 bg-gradient-to-b from-green-400 to-blue-500 p-8 justify-center`} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={tw`items-center mb-8`}>
        <Text style={tw`text-4xl font-bold text-white mb-2`}>Gestor de Tareas</Text>
        <Text style={tw`text-white text-2xl`}>Académicas - UEA</Text>
      </View>
      
      <View style={tw`bg-white/20 backdrop-blur-md rounded-3xl p-8 mb-6`}>
        <View style={tw`flex-row items-center bg-white/50 rounded-2xl p-4 mb-6`}>
          <Ionicons name="mail" size={24} color="#333" style={tw`mr-3`} />
          <TextInput
            style={tw`flex-1 text-lg p-0`}
            placeholder="Correo Institucional"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
        
        <View style={tw`flex-row items-center bg-white/50 rounded-2xl p-4 mb-6`}>
          <TextInput
            style={tw`flex-1 text-lg p-0 pr-10`}
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons name={showPassword ? "eye-off" : "eye"} size={24} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={tw`bg-blue-600 rounded-2xl py-5 px-8 mb-4`} onPress={handleLogin} disabled={loading}>
        <Text style={tw`text-white text-xl font-bold text-center`}>{loading ? 'Ingresando...' : 'Iniciar Sesión'}</Text>
      </TouchableOpacity>
      
      <Text style={tw`text-white/80 text-center mb-2`}>¿Olvidaste tu contraseña?</Text>
      <Text style={tw`text-white text-center`}>Desarrollado por Roland © UEA 2026</Text>
    </KeyboardAvoidingView>
  );
}