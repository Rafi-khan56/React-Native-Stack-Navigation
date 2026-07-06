import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {vs} from "react-native-size-matters"
import {s} from "react-native-size-matters"

const PriceComponent = () => {
  return (
<View style={{marginLeft: s(24), marginTop:vs(20),flexDirection:"row",alignItems:"center"}}>
    <Text style={styles.Txt}>TOTAL:</Text>
      <Text style={{fontSize:s(30), fontWeight:"400", color:"#181C2E", paddingLeft: s(15)}}>196$</Text>
    </View>
  )
}

export default PriceComponent

const styles = StyleSheet.create({
  Txt:{
     fontSize: s(14),
     fontWeight:"400",
     color:"#A0A5BA"
  }
})