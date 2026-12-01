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

import {turnosApi} from '../api/turnosApi';
import {Turno} from '../types/turno.types';

export function TurnosScreen() {
  const [loading, setLoading] =
    useState(true);

  const [turnos, setTurnos] =
    useState<Turno[]>([]);

  useEffect(() => {
    loadTurnos();
  }, []);
const loadTurnos = async () => {
  try {
    const data =
      await turnosApi.getMisTurnos();

    console.log(
      'TURNOS RAW:',
      JSON.stringify(
        data,
        null,
        2,
      ),
    );

    setTurnos(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={turnos}
      keyExtractor={item =>
        item.id.toString()
      }
      contentContainerStyle={
        styles.list
      }
      renderItem={({item}) => (
        <View style={styles.card}>
          <Text style={styles.codigo}>
            {item.codigo}
          </Text>

          <Text>
            Fecha: {item.fecha}
          </Text>

          <Text>
            Inicio: {item.horaInicio}
          </Text>

          <Text>
            Fin: {item.horaFin}
          </Text>

          <Text>
            Estado: {item.estado}
          </Text>

          {item.observaciones && (
            <Text>
              Obs: {item.observaciones}
            </Text>
          )}

          {item.motivoCancelacion && (
            <Text>
              Cancelación:
              {' '}
              {item.motivoCancelacion}
            </Text>
          )}
        </View>
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>
          No existen turnos
          registrados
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
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    elevation: 2,
  },

  codigo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1976D2',
    marginBottom: 8,
  },

  empty: {
    textAlign: 'center',
    marginTop: 40,
  },
});