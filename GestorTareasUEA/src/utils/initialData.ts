import AsyncStorage from '@react-native-async-storage/async-storage';

export const loadInitialData = async () => {
  const initialTasks = {
    AppsMoviles: [/* tus mockTasks */],
    Redes: [/* mockTasksRedes */],
    BasesDatos: []
  };
  await AsyncStorage.setItem('tasks', JSON.stringify(initialTasks));
};