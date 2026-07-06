
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screen/SplashScreen';

import ContactScreen from '../screen/ContactScreen';
import LoginScreen from '../screen/LoginPage';
import PaymentScreen from '../screen/PaymentScreen';
import ShoppingCardScreen from '../screen/ShoppingCardScreen';
import HomeScreen from '../screen/HomeScreen';
import SplashScreen2 from '../screen/SplashScreen2';

const Stack = createNativeStackNavigator();

export default function MainNavigationScreen() {
  return (
   
      <Stack.Navigator >
        <Stack.Screen name="SplashScreen"     component={SplashScreen} />
        <Stack.Screen name="SplashScreen2" component={SplashScreen2} /> 
        <Stack.Screen name="LoginScreen"     component={LoginScreen} />
        <Stack.Screen name="HomeScreen"  component={HomeScreen} />
        <Stack.Screen name="ContactScreen" component={ContactScreen} />
        <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
        <Stack.Screen name="ShoppingCardScreen" component={ShoppingCardScreen} />
      </Stack.Navigator>

  );
}