import React from 'react';

import {
  View,
  Text,
  Button,
  StyleSheet,
} from 'react-native';

import {useAuthStore} from '@store/authStore';

export function ProfileScreen() {
  const usuario = useAuthStore(
    state => state.usuario,
  );

  const agricultorId = useAuthStore(
    state => state.agricultorId,
  );

  const logout = useAuthStore(
    state => state.logout,
  );

  const handleLogout = () => {
  console.log('ANTES LOGOUT');

  logout();

  console.log('DESPUES LOGOUT');
};
const isAuthenticated = useAuthStore(
  state => state.isAuthenticated,
);

console.log(
  'PROFILE AUTH:',
  isAuthenticated,
);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Mi Perfil
      </Text>

      <Text style={styles.label}>
        Usuario:
      </Text>

      <Text style={styles.value}>
        {usuario}
      </Text>

      <Text style={styles.label}>
        Agricultor ID:
      </Text>

      <Text style={styles.value}>
        {agricultorId}
      </Text>

      <View style={styles.spacing} />

      <Button
        title="Cerrar sesión"
        color="#D32F2F"
        onPress={handleLogout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 30,
    textAlign: 'center',
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
  },

  value: {
    fontSize: 18,
    marginTop: 4,
  },

  spacing: {
    height: 40,
  },
});