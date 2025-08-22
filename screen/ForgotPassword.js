import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';
import { updatePassword } from '../users/users';
import { users } from '../users/users';

export default function ForgotPassword({ navigation }) {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleReset = async () => {
    if (!email || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'Please fill all fields!');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match!');
      return;
    }

      const emailExists = users.some(u => u.email === email); 
  if (!emailExists) { 
    Alert.alert('Error', 'Email does not exist!');
    return;
  }

    const success = updatePassword(email, newPassword);

    if (success) {
      Alert.alert('Success', 'Password reset successfully!');
      navigation.navigate('Login');
    } else {
      Alert.alert('Error', 'Email not found!');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Reset Password</Text>
      </View>

      {/* Info */}
      <Text style={styles.infoText}>
        Enter your email and your new password to reset your account password.
      </Text>

      {/* Inputs */}
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input} 
          placeholder="Email Address" 
          onChangeText={setEmail} 
        />
        <TextInput 
          style={styles.input} 
          placeholder="New Password" 
          secureTextEntry={true} 
          onChangeText={setNewPassword} 
        />
        <TextInput 
          style={styles.input} 
          placeholder="Confirm New Password" 
          secureTextEntry={true} 
          onChangeText={setConfirmPassword} 
        />
      </View>

      {/* Reset Button */}
      <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
        <Text style={styles.textResetButton}>Reset Password</Text>
      </TouchableOpacity>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Remember your password?</Text>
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
    marginBottom: 20,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 28,
    color: '#333',
  },
  infoText: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    width: '80%',
    marginBottom: 30,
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
  resetButton: {
    backgroundColor: '#31b509ff',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 50,
    marginTop: 10,
    marginBottom: 20,
  },
  textResetButton: {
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
