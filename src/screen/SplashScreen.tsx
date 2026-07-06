import { StyleSheet, View, Text } from 'react-native'
import React, { useEffect } from 'react'
import { s } from "react-native-size-matters"
import { SplashIcon } from '../assets/SvgLogo'


const SplashScreen = ({ navigation }) => {   // ✅ get navigation here

  useEffect(() => {                          // ✅ inside the component
    const timer = setTimeout(() => {
      navigation.replace('SplashScreen2')    // ✅ use it directly
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <View style={styles.Container}>
      <SplashIcon />
      <Text style={styles.Txt}>Stylish</Text>
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  Container: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    flexDirection: "row"
  },
  Txt: {
    fontSize: s(40),
    fontWeight: "700",
    color: "#F83758",
    paddingLeft: s(9)
  }
})