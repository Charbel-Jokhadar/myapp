import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

export const saveTransactions = async (expenses, incomes) => {
  try {
    const data = JSON.stringify({ expenses, incomes });
    await AsyncStorage.setItem('transactions', data);
    Alert.alert('Success', 'Transactions saved successfully!');
  } catch (error) {
    Alert.alert('Error', 'Failed to save transactions.');
  }
};

export const loadTransactions = async (setExpenses, setIncomes, currentExpenses, currentIncomes) => {
  try {
    const data = await AsyncStorage.getItem('transactions');
    if (data !== null) {
      const parsedData = JSON.parse(data);
      const savedExpenses = parsedData.expenses || [];
      const savedIncomes = parsedData.incomes || [];

      const mergedExpenses = [
        ...currentExpenses,
        ...savedExpenses.filter(se => !currentExpenses.some(ce => ce.id === se.id)),
      ];

      const mergedIncomes = [
        ...currentIncomes,
        ...savedIncomes.filter(si => !currentIncomes.some(ci => ci.id === si.id)),
      ];

      setExpenses(mergedExpenses);
      setIncomes(mergedIncomes);
      Alert.alert('Success', 'Transactions loaded and added successfully!');
    } else {
      Alert.alert('Info', 'No saved transactions found.');
    }
  } catch (error) {
    Alert.alert('Error', 'Failed to load transactions.');
  }
};
