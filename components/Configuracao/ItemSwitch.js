import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ItemSwitch({
  icon,
  titulo,
  texto,
  value,
  onValueChange,
  ultimo = false,
}) {
  return (
    <View style={[styles.opcao, ultimo && styles.semBorda]}>
      <View style={styles.iconArea}>
        <Ionicons name={icon} size={28} color="#006B3F" />
      </View>

      <View style={styles.info}>
        <Text style={styles.titulo}>
          {titulo}
        </Text>

        <Text style={styles.texto}>
          {texto}
        </Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#D1D5DB', true: '#006B3F' }}
        thumbColor="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  semBorda: {
    borderBottomWidth: 0,
  },

  iconArea: {
    width: 56,
    height: 56,
    borderRadius: 30,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  info: {
    flex: 1,
  },

  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },

  texto: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
});