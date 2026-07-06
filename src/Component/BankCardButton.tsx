import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React from 'react'
import {vs} from "react-native-size-matters"
import {s} from "react-native-size-matters"
import {FC} from "react";

interface ButtonComponent {
  title: string;
  backgroundColor: string;
  fontSize?: number;
  fontWeight?: "400" | "500" | "600" | "700";
  color?: string;
  icon?: React.ReactNode;
}

const BankCardButton: FC<ButtonComponent>= ({title , icon, backgroundColor, fontSize=16, fontWeight="600", color="#F17547"}) => {
  return (
    <TouchableOpacity style={[styles.Button, {backgroundColor} ]}>
      {icon}
      <Text style={{fontSize, fontWeight, color}} >{title}</Text>
    </TouchableOpacity>
  )
}

export default BankCardButton

const styles = StyleSheet.create({
  Button:{
    justifyContent:"center",
    alignItems:"center",
    paddingVertical: vs(15),
    backgroundColor:"#FFFFFF",
    borderWidth: s(2),
    borderColor:"#F0F5FA",
    borderRadius: s(10),
    flexDirection:"row",
    marginLeft:s(30),
    right:s(20),
    marginTop:vs(15)
  },
  
})