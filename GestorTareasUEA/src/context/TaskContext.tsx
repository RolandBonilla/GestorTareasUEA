import React, { createContext, useState, useContext, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Task {
  id: string;
  title: string;
  priority: 'alta' | 'media' | 'baja';
  dueDate: string;
  completed: boolean;
}

interface AppContextType {
  tasks: { [key: string]: Task[] };
  pendingCount: number;
  toggleTask: (materia: string, id: string) => void;
  addTask: (materia: string, task: Omit<Task, 'id' | 'completed'>) => void;
  userName: string;
  nextExam: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be inside provider');
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<{ [key: string]: Task[] }>({});
  const [userName, setUserName] = useState('Roland');
  const [nextExam, setNextExam] = useState('Seguridad este jueves');

  const pendingCount = Object.values(tasks).flat().filter(t => !t.completed).length;

  const toggleTask = async (materia: string, id: string) => {
    const newTasks = { ...tasks };
    newTasks[materia] = newTasks[materia]?.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ) || [];
    setTasks(newTasks);
    await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
  };

  const addTask = async (materia: string, newTask: Omit<Task, 'id' | 'completed'>) => {
    const id = Date.now().toString();
    const task: Task = { ...newTask, id, completed: false };
    const newTasks = { ...tasks };
    newTasks[materia] = [...(newTasks[materia] || []), task];
    setTasks(newTasks);
    await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
  };

  return (
    <AppContext.Provider value={{ tasks, pendingCount, toggleTask, addTask, userName, nextExam }}>
      {children}
    </AppContext.Provider>
  );
};