import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './telas/Login';
import Cadastro from './telas/Cadastro';
import MenuTabs from './navigation/MenuTabs';

import DetalhesJogo from './telas/DetalhesJogo';
import Selecao from './telas/Selecao';
import Configuracao from './telas/Configuracao';
import Notificacoes from './telas/Notificacoes';
import Historico from './telas/Historico';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Cadastro" component={Cadastro} />
        <Stack.Screen name="MenuTabs" component={MenuTabs} />

        <Stack.Screen name="DetalhesJogo" component={DetalhesJogo} />
        <Stack.Screen name="Selecao" component={Selecao} />
        <Stack.Screen name="Configuracao" component={Configuracao} />
        <Stack.Screen name="Notificacoes" component={Notificacoes} />
        <Stack.Screen name="Historico" component={Historico} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}