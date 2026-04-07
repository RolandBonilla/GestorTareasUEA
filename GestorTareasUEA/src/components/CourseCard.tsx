import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import tw from 'twrnc';

interface CourseProps {
  title: string;
  progress: string;
  icon: string;
  color: string;
  onPress: () => void;
}

export const CourseCard: React.FC<CourseProps> = ({ title, progress, icon, color, onPress }) => (
  <TouchableOpacity style={tw`bg-gradient-to-r from-blue-500 to-blue-600 p-5 rounded-2xl shadow-lg mb-4 items-center`} onPress={onPress}>
    <Ionicons name={icon as any} size={40} color="white" />
    <Text style={tw`text-white font-bold text-lg mt-2`}>{title}</Text>
    <Text style={tw`text-blue-100 text-sm`}>{progress}</Text>
  </TouchableOpacity>
);