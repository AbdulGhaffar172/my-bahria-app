import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ToastAndroid,
} from 'react-native';

const ChangePassword = ({ navigation }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = () => {

    if (password.length < 8) {
    //   console.log('Password must be at least 8 characters long');
    ToastAndroid.show('Password must be at least 8 characters long', ToastAndroid.SHORT);
      return;
    }

    if (password !== confirmPassword) {
        // console.log('Passwords do not match');
        ToastAndroid.show('Passwords do not match', ToastAndroid.SHORT);
        return;
    } else {
        // console.log('Password changed successfully');
        ToastAndroid.show('Password changed successfully', ToastAndroid.SHORT);
         navigation.goBack(); `                 `
    }
   
  };

  const handleCancel = () => {
    // Navigation or clear fields
    console.log('Cancelled');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Reset password</Text>
      <Text style={styles.subtitle}>Please enter a new password.</Text>

      <Text style={styles.label}>New password</Text>
      <TextInput
        style={styles.input}
        placeholder="At least 8 characters"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={styles.label}>Confirm new password</Text>
      <TextInput
        style={styles.input}
        placeholder="At least 8 characters"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Submit</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
        <Text style={styles.cancelButtonText}>Cancel</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default ChangePassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
    color: '#111',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#444',
    marginBottom: 24,
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight: 'bold',
    color: '#111',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
    color:'black',
    fontSize: 14,
    backgroundColor: '#fff',
  },
  submitButton: {
    backgroundColor: '#e60000',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: '#fff',
  },
  cancelButtonText: {
    color: '#333',
    fontWeight: '600',
    fontSize: 16,
  },
});
