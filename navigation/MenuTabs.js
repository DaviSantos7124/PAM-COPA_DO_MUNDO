import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Home from '../telas/Home';
import Jogos from '../telas/Jogos';
import Pesquisa from '../telas/Pesquisa';
import Favoritos from '../telas/Favoritos';
import Perfil from '../telas/Perfil';

const Tab = createBottomTabNavigator();

export default function MenuTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: '#006B3F',
        tabBarInactiveTintColor: '#8E8E93',

        tabBarStyle: {
          height:110,
          paddingTop: 8,
          paddingBottom: 25,
          borderTopWidth: 0,
          elevation: 10,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          marginBottom: 2,
          fontWeight: '600',
        },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = 'home-outline';
              break;

            case 'Jogos':
              iconName = 'football-outline';
              break;

            case 'Pesquisa':
              iconName = 'search-outline';
              break;

            case 'Favoritos':
              iconName = 'star-outline';
              break;

            case 'Perfil':
              iconName = 'person-outline';
              break;
          }

          return (
            <Ionicons
              name={iconName}
              size={24}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={Home}
      />

      <Tab.Screen
        name="Jogos"
        component={Jogos}
      />

      <Tab.Screen
        name="Pesquisa"
        component={Pesquisa}
      />

      <Tab.Screen
        name="Favoritos"
        component={Favoritos}
      />

      <Tab.Screen
        name="Perfil"
        component={Perfil}
      />
    </Tab.Navigator>
  );
}