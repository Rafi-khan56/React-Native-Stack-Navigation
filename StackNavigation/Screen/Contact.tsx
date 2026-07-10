import React from 'react';
import { View, Text, StyleSheet, Button} from 'react-native';

export default function ContactScreen({navigation}) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>This is contact page</Text>

      <View style={styles.buttonWrapper}>
              <Button title="Go to Service" onPress={() => navigation.navigate('Service')} />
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