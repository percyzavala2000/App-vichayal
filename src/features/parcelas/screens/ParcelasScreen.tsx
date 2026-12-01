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

import {parcelasApi} from '../api/parcelasApi';
import {Parcela} from '../types/parcela.types';

export function ParcelasScreen() {
  const [loading, setLoading] =
    useState(true);

  const [parcelas, setParcelas] =
    useState<Parcela[]>([]);

  useEffect(() => {
    loadParcelas();
  }, []);

  const loadParcelas = async () => {
    try {
      const data =
        await parcelasApi.getMisParcelas();

      console.log(
        'PARCELAS',
        data,
      );

      setParcelas(data);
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
      data={parcelas}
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

          <Text style={styles.nombre}>
            {item.nombre}
          </Text>

          <Text>
            Cultivo:
            {' '}
            {item.cultivo ??
              'No registrado'}
          </Text>

          <Text>
            Hectáreas:
            {' '}
            {item.hectareas}
          </Text>

          <Text>
            Estado:
            {' '}
            {item.estado}
          </Text>
        </View>
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>
          No tienes parcelas
          registradas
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
    color: '#2E7D32',
  },

  nombre: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },

  empty: {
    textAlign: 'center',
    marginTop: 40,
  },
});