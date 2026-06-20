import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const historicos = [
  {
    id: 1,
    ano: '2022',
    campeao: 'Argentina',
    vice: 'França',
    placar: '3 x 3',
    detalhe: 'Argentina venceu nos pênaltis',
    bandeira: 'https://flagcdn.com/w320/ar.png',
  },
  {
    id: 2,
    ano: '2018',
    campeao: 'França',
    vice: 'Croácia',
    placar: '4 x 2',
    detalhe: 'França campeã na Rússia',
    bandeira: 'https://flagcdn.com/w320/fr.png',
  },
  {
    id: 3,
    ano: '2014',
    campeao: 'Alemanha',
    vice: 'Argentina',
    placar: '1 x 0',
    detalhe: 'Gol de Götze na prorrogação',
    bandeira: 'https://flagcdn.com/w320/de.png',
  },
];

export default function Historico({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/Aplicativo/fundo.jpeg')}
        style={styles.fundo}
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.titulo}>Histórico</Text>

          <TouchableOpacity onPress={() => navigation.navigate('Pesquisa')}>
            <Ionicons name="search-outline" size={28} color="#006B3F" />
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitulo}>
          Veja campeões, finais e resultados marcantes das últimas Copas.
        </Text>

        {historicos.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={{ uri: item.bandeira }} style={styles.bandeira} />

            <View style={styles.info}>
              <Text style={styles.ano}>Copa do Mundo {item.ano}</Text>
              <Text style={styles.campeao}>Campeão: {item.campeao}</Text>
              <Text style={styles.final}>
                Final: {item.campeao} {item.placar} {item.vice}
              </Text>
              <Text style={styles.detalhe}>{item.detalhe}</Text>
            </View>

            <Ionicons name="trophy-outline" size={28} color="#006B3F" />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  fundo: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  scroll: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 45,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  titulo: {
    fontSize: 31,
    fontWeight: 'bold',
    color: '#111827',
  },

  subtitulo: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
    marginTop: 10,
    marginBottom: 25,
    width: '90%',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  bandeira: {
    width: 55,
    height: 55,
    borderRadius: 30,
    marginRight: 14,
  },

  info: {
    flex: 1,
  },

  ano: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },

  campeao: {
    fontSize: 14,
    color: '#006B3F',
    fontWeight: 'bold',
    marginTop: 4,
  },

  final: {
    fontSize: 13,
    color: '#374151',
    marginTop: 4,
  },

  detalhe: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
});