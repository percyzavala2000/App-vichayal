import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import {DashboardScreen} from '@features/dashboard/screens/DashboardScreen';
import {ParcelasScreen} from '@features/parcelas/screens/ParcelasScreen';
import {TurnosScreen} from '@features/turnos/screens/TurnosScreen';
import {NotificacionesScreen} from '@features/notificaciones/screens/NotificacionesScreen';
import {ProfileScreen} from '@features/profile/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{headerShown: false}}>
      <Tab.Screen
        name="Inicio"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons
              name="home"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Parcelas"
        component={ParcelasScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons
              name="sprout"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Turnos"
        component={TurnosScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons
              name="water"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Notificaciones"
        component={NotificacionesScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons
              name="bell"
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({color, size}) => (
            <MaterialCommunityIcons
              name="account"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}