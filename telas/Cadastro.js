import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { salvarUsuario } from '../services/storage';

export default function Cadastro({ navigation }) {
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [numero, setNumero] = useState('');
  const [pais, setPais] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  function formatarNumero(valor) {
    const apenasNumeros = valor.replace(/\D/g, '').slice(0, 13);

    let numeroFormatado = '';

    if (apenasNumeros.length > 0) {
      numeroFormatado = '+' + apenasNumeros.substring(0, 2);
    }

    if (apenasNumeros.length > 2) {
      numeroFormatado += ' ' + apenasNumeros.substring(2, 4);
    }

    if (apenasNumeros.length > 4) {
      numeroFormatado += ' ' + apenasNumeros.substring(4, 9);
    }

    if (apenasNumeros.length > 9) {
      numeroFormatado += '-' + apenasNumeros.substring(9, 13);
    }

    setNumero(numeroFormatado);
  }

  function formatarEmail(valor) {
    setEmail(valor.trim().toLowerCase());
  }

  function formatarPais(valor) {
    const texto = valor.trimStart();

    const formatado = texto
      .toLowerCase()
      .replace(/(?:^|\s)\S/g, (letra) => letra.toUpperCase());

    setPais(formatado);
  }

  function emailValido(emailDigitado) {
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(emailDigitado);
  }

  async function cadastrar() {
    if (
      !nomeUsuario ||
      !nomeCompleto ||
      !numero ||
      !pais ||
      !email ||
      !senha ||
      !confirmarSenha
    ) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }

    if (!emailValido(email)) {
      Alert.alert('Erro', 'Use um e-mail válido do Gmail. Ex: exemplo@gmail.com');
      return;
    }

    if (numero.length < 17) {
      Alert.alert('Erro', 'Digite o número completo. Ex: +55 13 99999-9999');
      return;
    }

    if (senha.length < 5) {
      Alert.alert('Erro', 'A senha precisa ter no mínimo 5 caracteres.');
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }

    const usuario = {
      nomeUsuario: nomeUsuario.trim(),
      nomeCompleto: nomeCompleto.trim(),
      numero,
      pais,
      email,
      senha,
      dataCadastro: new Date().toLocaleDateString('pt-BR'),
    };

    await salvarUsuario(usuario);

    Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');

    navigation.navigate('Login');
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <Image
        source={require('../assets/Aplicativo/fundo.jpeg')}
        style={styles.fundo}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity
          style={styles.voltar}
          onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={32} color="#006B3F" />
        </TouchableOpacity>

        <View style={styles.logoArea}>
          <Image
            source={require('../assets/Aplicativo/logo.jpeg')}
            style={styles.logo}
          />

          <Text style={styles.subtitulo}>Crie sua conta para continuar</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.titulo}>Criar conta</Text>

          <Text style={styles.texto}>
            Preencha seus dados para se cadastrar
          </Text>

          <Text style={styles.label}>Nome de usuário</Text>
          <View style={styles.inputBox}>
            <Ionicons name="person-outline" size={22} color="#006B3F" />
            <TextInput
              placeholder="Digite seu nome de usuário"
              style={styles.input}
              value={nomeUsuario}
              onChangeText={setNomeUsuario}
            />
          </View>

          <Text style={styles.label}>Nome completo</Text>
          <View style={styles.inputBox}>
            <Ionicons name="person-outline" size={22} color="#006B3F" />
            <TextInput
              placeholder="Digite seu nome completo"
              style={styles.input}
              value={nomeCompleto}
              onChangeText={setNomeCompleto}
            />
          </View>

          <Text style={styles.label}>Número</Text>
          <View style={styles.inputBox}>
            <Ionicons name="call-outline" size={22} color="#006B3F" />
            <TextInput
              placeholder="+55 13 99999-9999"
              style={styles.input}
              keyboardType="phone-pad"
              value={numero}
              onChangeText={formatarNumero}
              maxLength={17}
            />
          </View>

          <Text style={styles.label}>País / Seleção favorita</Text>
          <View style={styles.inputBox}>
            <Ionicons name="flag-outline" size={22} color="#006B3F" />
            <TextInput
              placeholder="Ex: Brasil, Argentina, França..."
              style={styles.input}
              value={pais}
              onChangeText={formatarPais}
            />
          </View>

          <Text style={styles.label}>E-mail</Text>
          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={22} color="#006B3F" />
            <TextInput
              placeholder="exemplo@gmail.com"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={formatarEmail}
            />
          </View>

          <Text style={styles.label}>Senha</Text>
          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={22} color="#006B3F" />
            <TextInput
              placeholder="Mínimo 5 caracteres"
              secureTextEntry
              style={styles.input}
              value={senha}
              onChangeText={setSenha}
            />
            <Ionicons name="eye-outline" size={22} color="#006B3F" />
          </View>

          <Text style={styles.label}>Confirmar senha</Text>
          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={22} color="#006B3F" />
            <TextInput
              placeholder="Confirme sua senha"
              secureTextEntry
              style={styles.input}
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
            />
            <Ionicons name="eye-outline" size={22} color="#006B3F" />
          </View>

          <TouchableOpacity style={styles.botao} onPress={cadastrar}>
            <Text style={styles.textoBotao}>CADASTRAR</Text>
          </TouchableOpacity>

          <Text style={styles.ou}>OU</Text>

          <View style={styles.loginArea}>
            <Text style={styles.loginTexto}>Já tem uma conta? </Text>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Faça login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 50,
  },

  fundo: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  voltar: {
    position: 'absolute',
    top: 45,
    left: 25,
    zIndex: 10,
  },

  logoArea: {
    alignItems: 'center',
    marginTop: 30,
  },

  logo: {
    width: 300,
    height: 190,
    resizeMode: 'contain',
  },

  subtitulo: {
    color: '#9CA3AF',
    fontSize: 14,
    marginTop: -20,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 28,
    marginTop: 25,
    borderRadius: 28,
    padding: 18,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#006B3F',
    textAlign: 'center',
  },

  texto: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 18,
    fontSize: 14,
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 6,
    fontSize: 14,
    color: '#222',
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 13,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
  },

  botao: {
    backgroundColor: '#006B3F',
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  ou: {
    textAlign: 'center',
    color: '#aaa',
    marginVertical: 13,
    fontSize: 15,
  },

  loginArea: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  loginTexto: {
    color: '#555',
    fontSize: 14,
  },

  loginLink: {
    color: '#006B3F',
    fontWeight: 'bold',
    fontSize: 14,
  },
});