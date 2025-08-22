import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import HomeScreen from './screen/HomeScreen';
import  Login  from "./screen/Login";
import SignUp from "./screen/SignUp";
import ForgotPassword from "./screen/ForgotPassword";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StackScreen } from 'react-native-screens';
import { useEffect } from 'react';
import { loadUsers } from './users/users';

const Stack = createNativeStackNavigator();

export default function App() {
    useEffect(() => {
    loadUsers(); 
  }, []);
  return (
    <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">

        <Stack.Screen name="SignUp" component={SignUp} options={{headerShown: false}} />

        <Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{headerShown: false}} />

        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />

        <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ headerShown: false }} />

      </Stack.Navigator>
  </NavigationContainer>
  );
}


