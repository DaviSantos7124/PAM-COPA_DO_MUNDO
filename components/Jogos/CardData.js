import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardData({
  dia,
  mes,
  semana,
  ativo = false,
  todos = false,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={[styles.container, ativo && styles.containerAtivo]}
      onPress={onPress}
    >
      {todos ? (
        <>
          <Ionicons
            name="calendar-outline"
            size={25}
            color={ativo ? '#fff' : '#006B3F'}
          />
          <Text style={[styles.todos, ativo && styles.textoAtivo]}>
            TODOS
          </Text>
        </>
      ) : (
        <>
          <Text style={[styles.dia, ativo && styles.textoAtivo]}>{dia}</Text>
          <Text style={[styles.mes, ativo && styles.textoAtivo]}>{mes}</Text>
          <Text style={[styles.semana, ativo && styles.textoAtivo]}>
            {semana}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 72,
    height: 78,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  containerAtivo: {
    backgroundColor: '#006B3F',
  },

  dia: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#111827',
  },

  mes: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },

  semana: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#006B3F',
    marginTop: 2,
  },

  todos: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#006B3F',
    marginTop: 5,
  },

  textoAtivo: {
    color: '#fff',
  },
});