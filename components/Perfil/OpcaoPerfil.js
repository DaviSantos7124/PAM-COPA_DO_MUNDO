import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function OpcaoPerfil({
  icon,
  label,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.opcao}
      onPress={onPress}
    >
      <Ionicons
        name={icon}
        size={25}
        color="#006B3F"
      />

      <Text style={styles.opcaoTexto}>
        {label}
      </Text>

      <Ionicons
        name="chevron-forward"
        size={22}
        color="#111827"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  opcao: {
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 10,
  },

  opcaoTexto: {
    flex: 1,
    marginLeft: 12,
    fontWeight: 'bold',
    color: '#111827',
    fontSize: 15,
  },
});