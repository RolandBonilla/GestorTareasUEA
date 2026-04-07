import React from 'react';
import { View, Text, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/TaskContext';
import { CourseCard } from '../components/CourseCard';
import tw from 'twrnc';

export default function HomeScreen({ navigation }: any) {
  const { pendingCount, userName, nextExam } = useAppContext();

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      <StatusBar style="dark" />
      <ScrollView style={tw`flex-1 p-6`}>
        <View style={tw`mb-8`}>
          <Text style={tw`text-4xl font-bold text-gray-800`}>¡Hola, {userName}!</Text>
          <Text style={tw`text-lg text-gray-600 mt-2`}>Hoy es un gran día para avanzar</Text>
        </View>

        <View style={tw`flex-row justify-between items-center mb-8 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl shadow-xl`}>
          <View>
            <Text style={tw`text-3xl font-bold text-white mb-1`}>{pendingCount}</Text>
            <Text style={tw`text-white/90 text-lg`}>Tareas Pendientes</Text>
          </View>
          <View style={tw`bg-white/20 p-4 rounded-2xl`}>
            <Text style={tw`text-white font-semibold`}>{nextExam}</Text>
          </View>
        </View>

        <Text style={tw`text-xl font-bold text-gray-800 mb-6`}>Mis Cursos</Text>
        
        <CourseCard
          title="Aplicaciones Móviles"
          progress="3/5 entregas"
          icon="phone-portrait"
          color="#3B82F6"
          onPress={() => navigation.navigate('AppsMoviles')}
        />
        <CourseCard
          title="Bases de Datos"
          progress="4/6 entregas"
          icon="server"
          color="#10B981"
          onPress={() => navigation.navigate('BasesDatos')}
        />
        <CourseCard
          title="Redes de Computadoras"
          progress="2/4 entregas"
          icon="git-network"
          color="#F59E0B"
          onPress={() => navigation.navigate('Redes')}
        />
      </ScrollView>
    </View>
  );
}