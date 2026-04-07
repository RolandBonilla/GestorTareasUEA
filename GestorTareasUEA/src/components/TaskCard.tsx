import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import tw from 'twrnc';

interface TaskProps {
  task: any;
  onToggle: () => void;
}

export const TaskCard: React.FC<TaskProps> = ({ task, onToggle }) => {
  const priorityColor = task.priority === 'alta' ? '#EF4444' : task.priority === 'media' ? '#F59E0B' : '#10B981';
  const dueText = new Date(task.dueDate).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <TouchableOpacity style={tw`bg-white p-4 mb-3 rounded-xl shadow-md`} onPress={onToggle}>
      <View style={tw`flex-row items-center justify-between`}>
        <View style={tw`flex-row items-center flex-1`}>
          <TouchableOpacity style={tw`w-6 h-6 rounded-full bg-gray-200 mr-3 ${task.completed ? 'bg-green-500' : ''}`} />
          <Text style={tw`text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
            {task.title}
          </Text>
        </View>
        <View style={tw`flex-row items-center`}>
          <View style={[tw`w-3 h-3 rounded-full mr-2`, { backgroundColor: priorityColor }]} />
          <Text style={tw`text-xs text-gray-500 mr-3`}>{dueText}</Text>
          <Ionicons name={task.completed ? "checkmark-circle" : "radio-button-off"} size={24} color={task.completed ? '#10B981' : '#6B7280'} />
        </View>
      </View>
    </TouchableOpacity>
  );
};