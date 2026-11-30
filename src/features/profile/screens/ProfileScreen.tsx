import React, {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  Button,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import {useAuthStore} from '@store/authStore';

import {profileApi} from '../api/profileApi';

export function ProfileScreen() {
  const logout = useAuthStore(
    state => state.logout,
  );

  const [loading, setLoading] =
    useState(true);

  const [profile, setProfile] =
    useState<any>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data =
        await profileApi.me();

      console.log(
        'PROFILE',
        data,
      );

      setProfile(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Mi Perfil
      </Text>

      <Text>
        Cuenta ID:
        {' '}
        {profile?.cuentaId}
      </Text>

      <Text>
        Agricultor ID:
        {' '}
        {profile?.agricultorId}
      </Text>

      <Text>
        Usuario:
        {' '}
        {profile?.usuario}
      </Text>

      <View
        style={{height: 30}}
      />

      <Button
        title="Cerrar sesión"
        color="#D32F2F"
        onPress={logout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
  },
});