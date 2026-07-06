
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import MainNavigationScreen from './src/NavigitionScreen/StackNave';



export default function App() {
  return (
    
   <NavigationContainer >
     <MainNavigationScreen />
   </NavigationContainer>

  );
}

const styles = StyleSheet.create({
  
});
