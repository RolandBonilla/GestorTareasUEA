import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, Alert, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/TaskContext';
import { TaskCard } from '../components/TaskCard';
import tw from 'twrnc';

const mockTasks = [
  { id: '1', title: 'Prototipo de Interfaz UI', priority: 'alta' as const, dueDate: '2026-04-10' },
  { id: '2', title: 'Programación Base Datos Local', priority: 'media' as const, dueDate: '2026-04-12' },
  { id: '3', title: 'Integración APIs Expo', priority: 'alta' as const, dueDate: '2026-04-08' },
  { id: '4', title: 'Testing Emulador iOS', priority: 'baja' as const, dueDate: '2026-04-15' },
  { id: '5', title: 'Informe Multiplataforma', priority: 'media' as const, dueDate: '2026-04-14' },
];

export default function AppsMovilesScreen() {
  const { tasks, toggleTask, addTask } = useAppContext();
  const [materiaTasks, setMateriaTasks] = useState(mockTasks);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', priority: 'media' as const, dueDate: '' });

  useEffect(() => {
    setMateriaTasks(tasks['AppsMoviles'] || mockTasks);
  }, [tasks]);

  const handleToggle = (id: string) => toggleTask('AppsMoviles', id);

  const handleAddTask = () => {
    if (!newTask.title || !newTask.dueDate) return Alert.alert('Error', 'Completa todos los campos');
    addTask('AppsMoviles', newTask);
    setModalVisible(false);
    setNewTask({ title: '', priority: 'media' as const, dueDate: '' });
  };

  return (
    <View style={tw`flex-1 bg-gray-50`}>
      <View style={tw`flex-row justify-between items-center p-6 bg-gradient-to-r from-purple-500 to-pink-500`}>
        <Text style={tw`text-2xl font-bold text-white`}>Aplicaciones Móviles</Text>
        <TouchableOpacity style={tw`bg-white/20 p-3 rounded-full`} onPress={() => setModalVisible(true)}>
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={materiaTasks}
        renderItem={({ item }) => <TaskCard task={item} onToggle={() => handleToggle(item.id)} />}
        keyExtractor={item => item.id}
        contentContainerStyle={tw`p-4`}
      />

      <Modal visible={modalVisible} animationType="slide">
        <View style={tw`flex-1 justify-center p-8 bg-gray-50`}>
          <Text style={tw`text-2xl font-bold text-gray-800 mb-6 text-center`}>Nueva Tarea</Text>
          <TextInput
            style={tw`bg-white p-4 rounded-xl mb-4 text-lg border border-gray-200`}
            placeholder="Título de la tarea"
            value={newTask.title}
            onChangeText={setNewTask}
          />
          <TextInput
            style={tw`bg-white p-4 rounded-xl mb-6 text-lg border border-gray-200`}
            placeholder="Fecha (YYYY-MM-DD)"
            value={newTask.dueDate}
            onChangeText={(text) => setNewTask({ ...newTask, dueDate: text })}
          />
          <View style={tw`flex-row justify-around mb-6`}>
            {(['alta', 'media', 'baja'] as const).map(p => (
              <TouchableOpacity
                key={p}
                style={tw`p-3 rounded-xl ${newTask.priority === p ? 'bg-blue-500' : 'bg-gray-200'}`}
                onPress={() => setNewTask({ ...newTask, priority: p })}
              >
                <Text style={tw`font-semibold ${newTask.priority === p ? 'text-white' : 'text-gray-700'}`}>{p}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={tw`flex-row justify-around`}>
            <TouchableOpacity style={tw`bg-gray-300 p-4 rounded-xl flex-1 mr-2`} onPress={() => setModalVisible(false)}>
              <Text style={tw`text-center font-bold`}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={tw`bg-blue-500 p-4 rounded-xl flex-1 ml-2`} onPress={handleAddTask}>
              <Text style={tw`text-white text-center font-bold`}>Agregar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}