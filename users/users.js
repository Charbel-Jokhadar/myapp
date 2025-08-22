import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

export let users = [
  { email: 'Charbel.jokhadar@gmail.com', password: '123' },
    { email: 'Michael.mrad@gmail.com', password: '456' },
];

export const loadUsers = async () => {
  try {
    const data = await AsyncStorage.getItem('users');
    if (data) {
      users = JSON.parse(data);
    }
  } catch (error) {
    console.log('Failed to load users:', error);
  }
};

export const saveUsers = async () => {
  try {
    await AsyncStorage.setItem('users', JSON.stringify(users));
  } catch (error) {
    console.log('Failed to save users:', error);
  }
};

export const updatePassword = async (email, newPassword) => {
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      users[i].password = newPassword;
      await saveUsers(); 
      return true;
    }
  }
  return false;
};