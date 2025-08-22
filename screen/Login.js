import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [Password, setPassword] = useState('');

  const handleReset = async () => {
    if (!email || !Password) {
      Alert.alert('Error', 'Please fill all fields!');
      return;
    }

    try {
      const storedUsers = await AsyncStorage.getItem('users');
      const usersArray = storedUsers ? JSON.parse(storedUsers) : [];

      const validUser = usersArray.some(u => u.email === email && u.password === Password);

      if (validUser) {
        navigation.navigate('HomeScreen');
      } else {
        Alert.alert('Error', 'Invalid email or password!');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong while logging in.');
    }
  };

  return (
    <View style={styles.all}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Log in Page</Text>
      </View>
      <View style={styles.loginParam}>
        <Text style={styles.loginParamText}>Log in</Text>
      </View>
      <View>
        <TextInput
          style={styles.input}
          placeholder="e.g. user.xxx@gmail.com"
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry={true}
          onChangeText={setPassword}
        />
      </View>
      <View>
        <TouchableOpacity style={styles.LoginButton} onPress={handleReset}>
          <Text style={styles.textLoginButton}>Log in</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.footer}>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.footerLink}>Sign Up</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.footerLinkRight}>Forgot Password ?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  all: {
    flex: 1,
    backgroundColor: '#d2d0d0ff',
  },
  header: {
    marginTop: 100,
    marginLeft: 140,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 25,
  },
  loginParam: {
    marginTop: 170,
    marginLeft: 170,
  },
  loginParamText: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  input: {
    borderWidth: 1,
    marginTop: 20,
    marginLeft: 30,
    marginRight: 30,
    borderColor: '#777',
    borderRadius: 7,
    paddingHorizontal: 10,
    fontSize: 16,
    marginBottom: 15,
  },
  LoginButton: {
    borderWidth: 1.5,
    backgroundColor: '#31b509ff',
    borderColor: '#048210ff',
    paddingVertical: 10,
    marginLeft: 15,
    marginRight: 15,
    marginTop: 15,
    borderRadius: 20,
  },
  textLoginButton: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
    color: '#fff',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },
  footerLink: {
    fontSize: 15,
    color: '#2648f3ff',
    fontWeight: 'bold',
    marginLeft: 10,
    textDecorationLine: 'underline',
  },
  footerLinkRight: {
    fontSize: 15,
    color: '#ff3333',
    fontWeight: 'bold',
    marginLeft: 40,
    textDecorationLine: 'underline',
  },
});
