import React, {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import {notificacionesApi}
  from '../api/notificacionesApi';

import {Notificacion}
  from '../types/notificacion.types';

export function NotificacionesScreen() {
  const [loading, setLoading] =
    useState(true);

  const [notificaciones,
    setNotificaciones] =
    useState<Notificacion[]>([]);

  useEffect(() => {
    loadNotificaciones();
  }, []);

  const loadNotificaciones =
    async () => {
      try {
        const data =
          await notificacionesApi
            .getMisNotificaciones();

        console.log(
          'NOTIFICACIONES RAW:',
          JSON.stringify(
            data,
            null,
            2,
          ),
        );

        setNotificaciones(data.contenido);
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
    <FlatList
      data={notificaciones}
      keyExtractor={item =>
        item.id.toString()
      }
      contentContainerStyle={
        styles.list
      }
      renderItem={({item}) => (
        <View style={styles.card}>
          <Text style={styles.title}>
            {item.titulo}
          </Text>

          <Text>
            {item.mensaje}
          </Text>

          {item.fecha && (
            <Text
              style={styles.meta}>
              {item.fecha}
            </Text>
          )}

          {item.estado && (
            <Text
              style={styles.meta}>
              Estado:
              {' '}
              {item.estado}
            </Text>
          )}
        </View>
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>
          No existen
          notificaciones
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  list: {
    padding: 16,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },

  meta: {
    marginTop: 8,
    color: '#666',
    fontSize: 12,
  },

  empty: {
    textAlign: 'center',
    marginTop: 40,
  },
});