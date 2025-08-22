import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SignUp({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const saveUser = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields!");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match!");
      return;
    }

    try {
      const storedUsers = await AsyncStorage.getItem('users');
      let usersArray;
      if (storedUsers) {
        usersArray = JSON.parse(storedUsers);
      } else {
        usersArray = [];
      }

      const existingUser = usersArray.find(u => u.email === email);
      if (existingUser) {
        Alert.alert("Error", "Email already exists!");
        return;
      }

      usersArray.push({ email, password });
      await AsyncStorage.setItem('users', JSON.stringify(usersArray));

      Alert.alert("Success", "Account created successfully!");
      navigation.navigate("Login");
    } catch (error) {
      Alert.alert("Error", "Something went wrong while saving!");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Sign Up</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Email Address" onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry={true} onChangeText={setPassword} />
        <TextInput style={styles.input} placeholder="Confirm Password" secureTextEntry={true} onChangeText={setConfirmPassword} />
      </View>

      <TouchableOpacity style={styles.signUpButton} onPress={saveUser}>
        <Text style={styles.textSignUpButton}>Sign Up</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.footerLink}> Log In</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#d2d0d0ff',
    alignItems: 'center',
    paddingVertical: 50,
  },
  header: {
    marginBottom: 30,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 28,
    color: '#333',
  },
  inputContainer: {
    width: '85%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#777',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  signUpButton: {
    backgroundColor: '#31b509ff',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 50,
    marginTop: 10,
    marginBottom: 20,
  },
  textSignUpButton: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
    color: '#fff',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  footerText: {
    fontSize: 14,
    color: '#555',
  },
  footerLink: {
    fontSize: 14,
    color: '#31b509ff',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});
