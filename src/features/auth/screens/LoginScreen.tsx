import React, {useState} from 'react';

import {
  View,
  Text,
  Button,
  Alert,
  TextInput,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import {useAuthStore} from '@store/authStore';

import {authApi} from '../api/authApi';

export function LoginScreen() {
  const setSession =
    useAuthStore(state => state.setSession);

  const [usuario, setUsuario] =
    useState('');

  const [password, setPassword] =
    useState('');

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async () => {
    if (!usuario.trim()) {
      Alert.alert(
        'Validación',
        'Ingrese usuario',
      );
      return;
    }

    if (!password.trim()) {
      Alert.alert(
        'Validación',
        'Ingrese contraseña',
      );
      return;
    }

    try {
      setLoading(true);

      const response =
        await authApi.login({
          usuario,
          password,
        });

      setSession(
        response.accessToken,
        response.refreshToken,
        response.agricultorId,
        response.usuario,
      );
    } catch (error) {
      console.error(error);

      Alert.alert(
        'Error',
        'Usuario o contraseña incorrectos',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Vichayal Riego
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Usuario"
        value={usuario}
        onChangeText={setUsuario}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#2E7D32"
        />
      ) : (
        <Button
          title="Ingresar"
          onPress={handleLogin}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2E7D32',
  },

  input: {
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 16,
  },
});