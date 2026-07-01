import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome } from '@expo/vector-icons';
import Splash from './Telas/splash';
import Login from './Telas/login';
import Inicio from './Telas/inicio';
import Buscarreceitas from './Telas/buscarreceitas';
import Receitaaleatoria from './Telas/receitaaleatoria';
import Registar from './Telas/registrar'; 
import Esqueceuasenha from './Telas/esqueceuasenha';

const Tab = createBottomTabNavigator();

export default function Rotas() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Splash" 
        screenOptions={{
          headerShown: false, 
          tabBarActiveTintColor: '#8B5E3C', 
          tabBarInactiveTintColor: '#6B4F3A',
        }}
      >
        <Tab.Screen 
          name="Splash" 
          component={Splash} 
          options={{ tabBarStyle: { display: 'none' } }} 
        />
        <Tab.Screen 
          name="Login" 
          component={Login} 
          options={{ tabBarStyle: { display: 'none' } }} 
        />
        <Tab.Screen 
          name="Registrar" 
          component={Registar} 
          options={{ tabBarStyle: { display: 'none' } }} 
        />
        <Tab.Screen 
          name="Esqueceuasenha" 
          component={Esqueceuasenha} 
          options={{ tabBarStyle: { display: 'none' } }} 
        />
        <Tab.Screen 
          name="Inicio" 
          component={Inicio} 
          options={{
            title: 'Início',
            tabBarIcon: ({ color, size }) => <FontAwesome name="home" size={size} color={color} />
          }}
        />
        <Tab.Screen 
          name="Buscarreceitas" 
          component={Buscarreceitas} 
          options={{
            title: 'Buscar',
            tabBarIcon: ({ color, size }) => <FontAwesome name="search" size={size} color={color} />
          }}
        />
        <Tab.Screen 
          name="Receitaaleatoria" 
          component={Receitaaleatoria} 
          options={{
            title: 'Aleatória',
            tabBarIcon: ({ color, size }) => <FontAwesome name="random" size={size} color={color} />
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}