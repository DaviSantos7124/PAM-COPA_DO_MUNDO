import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  buscarConfiguracoes,
  salvarConfiguracoes,
  removerUsuario,
} from '../services/storage';

import CardConfiguracao from '../components/Configuracao/CardConfiguracao';
import ItemConfiguracao from '../components/Configuracao/ItemConfiguracao';
import ItemSwitch from '../components/Configuracao/ItemSwitch';

export default function Configuracao({ navigation }) {
  const [notificacoes, setNotificacoes] = useState(true);

  useEffect(() => {
    async function carregarConfiguracoes() {
      const config = await buscarConfiguracoes();

      if (config) {
        setNotificacoes(config.notificacoes ?? true);
      }
    }

    carregarConfiguracoes();
  }, []);

  async function alterarNotificacoes(valor) {
    setNotificacoes(valor);

    await salvarConfiguracoes({
      notificacoes: valor,
      idioma: 'Português',
      fusoHorario: 'São Paulo (GMT-3)',
    });
  }

  async function sairConta() {
    await removerUsuario();
    navigation.replace('Login');
  }

  function confirmarSair() {
    Alert.alert('Sair da conta', 'Deseja realmente sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', onPress: sairConta },
    ]);
  }

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/Aplicativo/fundo.jpeg')}
        style={styles.fundo}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.header}>
          <Ionicons
            name="chevron-back"
            size={32}
            color="#006B3F"
            onPress={() => navigation.goBack()}
          />

          <Text style={styles.tituloHeader}>Configurações</Text>

          <View style={{ width: 32 }} />
        </View>

        <CardConfiguracao titulo="CONTA">
          <ItemConfiguracao
            icon="person-outline"
            titulo="Editar perfil"
            texto="Atualize suas informações pessoais"
          />

          <ItemConfiguracao
            icon="lock-closed-outline"
            titulo="Alterar senha"
            texto="Altere sua senha de acesso"
          />

          <ItemConfiguracao
            icon="mail-outline"
            titulo="Alterar e-mail"
            texto="Atualize o e-mail da sua conta"
            ultimo
          />
        </CardConfiguracao>

        <CardConfiguracao titulo="PREFERÊNCIAS">
          <ItemSwitch
            icon="notifications-outline"
            titulo="Notificações"
            texto="Receba alertas sobre jogos, gols e resultados"
            value={notificacoes}
            onValueChange={alterarNotificacoes}
          />

          <ItemConfiguracao
            icon="star-outline"
            titulo="Jogos favoritos"
            texto="Gerencie seus jogos e seleções favoritos"
            onPress={() => navigation.navigate('Favoritos')}
          />

          <ItemConfiguracao
            icon="globe-outline"
            titulo="Idioma do aplicativo"
            texto="Escolha o idioma do aplicativo"
            valor="Português"
          />

          <ItemConfiguracao
            icon="calendar-outline"
            titulo="Fuso horário"
            texto="Selecione o fuso horário"
            valor="São Paulo (GMT-3)"
            ultimo
          />
        </CardConfiguracao>

        <CardConfiguracao titulo="APLICATIVO">
          <ItemConfiguracao
            icon="information-circle-outline"
            titulo="Sobre o aplicativo"
            texto="Informações sobre o app e créditos"
          />

          <ItemConfiguracao
            icon="help-circle-outline"
            titulo="Ajuda e suporte"
            texto="Dúvidas, sugestões ou problemas"
            ultimo
          />
        </CardConfiguracao>

        <CardConfiguracao titulo="CONTA">
          <ItemConfiguracao
            icon="log-out-outline"
            titulo="Sair da conta"
            texto="Encerrar sessão neste dispositivo"
            vermelho
            ultimo
            onPress={confirmarSair}
          />
        </CardConfiguracao>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  fundo: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  scroll: {
    paddingHorizontal: 22,
    paddingTop: 45,
    paddingBottom: 45,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },

  tituloHeader: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#006B3F',
  },
});