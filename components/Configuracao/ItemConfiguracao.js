import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ItemConfiguracao({
  icon,
  titulo,
  texto,
  valor,
  onPress,
  vermelho = false,
  ultimo = false,
}) {
  return (
    <TouchableOpacity
      style={[styles.opcao, ultimo && styles.semBorda]}
      onPress={onPress}
    >
      <View style={[styles.iconArea, vermelho && styles.iconVermelho]}>
        <Ionicons
          name={icon}
          size={28}
          color={vermelho ? '#DC2626' : '#006B3F'}
        />
      </View>

      <View style={styles.info}>
        <Text style={[styles.titulo, vermelho && styles.tituloVermelho]}>
          {titulo}
        </Text>

        <Text style={styles.texto}>
          {texto}
        </Text>
      </View>

      {valor && (
        <Text style={styles.valor} numberOfLines={1}>
          {valor}
        </Text>
      )}

      <Ionicons
        name="chevron-forward"
        size={24}
        color={vermelho ? '#DC2626' : '#111827'}
      />
    </TouchableOpacity>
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

  iconVermelho: {
    backgroundColor: '#FEE2E2',
  },

  info: {
    flex: 1,
  },

  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },

  tituloVermelho: {
    color: '#DC2626',
  },

  texto: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },

  valor: {
    fontSize: 13,
    color: '#006B3F',
    fontWeight: 'bold',
    marginRight: 8,
    maxWidth: 115,
    textAlign: 'right',
  },
});