import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { login } from '../store/authActions';
import { AppDispatch } from '../store/store';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch:AppDispatch = useDispatch();

  const handleLogin = async () => {
    // Replace with real authentication
    if (username === 'user' && password === 'pass') {
      dispatch(login('mock-jwt-token'));
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    
    <View style={styles.container}>
      <Text>Login</Text>
      {error ? <Text style={{color:'red'}}>{error}</Text> : null}
      <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={styles.input} />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:24 },
  input:{borderWidth:1, width:'80%', borderRadius:8, marginVertical:10, padding:8}
});