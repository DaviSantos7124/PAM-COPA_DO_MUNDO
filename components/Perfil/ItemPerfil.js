import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ItemPerfil({
  icon,
  label,
  value,
  arrow = false,
}) {
  return (
    <View style={styles.item}>
      <Ionicons
        name={icon}
        size={24}
        color="#006B3F"
      />

      <Text style={styles.itemLabel}>
        {label}
      </Text>

      <Text
        style={styles.itemValue}
        numberOfLines={1}
      >
        {value}
      </Text>

      {arrow && (
        <Ionicons
          name="chevron-forward"
          size={22}
          color="#111827"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 10,
  },

  itemLabel: {
    flex: 1,
    marginLeft: 12,
    fontWeight: 'bold',
    color: '#111827',
    fontSize: 14,
  },

  itemValue: {
    maxWidth: 140,
    color: '#6B7280',
    fontSize: 13,
    textAlign: 'right',
  },
});