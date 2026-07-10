import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function HomeScreen({navigation}:any) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>This is home page</Text>

      <View style={styles.buttonWrapper}>
        <Button title="Go to Contact" onPress={() => navigation.navigate('Contact')} />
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
    marginBottom: 20,
  },
  buttonWrapper: {
    marginTop: 10,
    width: '60%',
  },
});