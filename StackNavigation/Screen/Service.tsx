import React from 'react';
import { View, Text, StyleSheet, Button} from 'react-native';

export default function ServiceScreen({navigation}) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>This is service page</Text>
  
   <View style={styles.buttonWrapper}>
          <Button title="Go to Home" onPress={() => navigation.navigate('Contact')} />
        </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
   buttonWrapper: {
    marginTop: 10,
    width: '60%',
  },
});