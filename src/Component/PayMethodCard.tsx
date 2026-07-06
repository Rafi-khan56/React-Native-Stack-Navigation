import { StyleSheet, Text, TouchableOpacity, View, } from 'react-native'
import React, { ReactNode, FC} from 'react'
import {s} from "react-native-size-matters";
import {vs} from "react-native-size-matters";
import Entypo from '@expo/vector-icons/Entypo';


interface PaymentMethodCardProps{
     isSelected?: boolean
     title: string;
     icon: ReactNode;
     onPress?: Void;

}

const PaymentMethodCard: FC  <PaymentMethodCardProps> = ({isSelected = false, title , icon, onPress}) => {
  return (
    <TouchableOpacity onPress={onPress}  style={{ width: s(85) ,  marginTop: vs(40)}}>
        {isSelected && <View style={styles.CardCheckMarkContainer}>
            <Entypo name="check" size={18} color="#fff" />
            </View>}
        <View style={[styles.Card , isSelected && styles.selectedCard]} >
            {icon}
        </View>
      <Text style={styles.label}>{title}</Text>
    </TouchableOpacity>
  )
}

export default  PaymentMethodCard;

const styles = StyleSheet.create({
    Card:{
        width: s(85),
        height: vs(72),
        borderRadius: s(12),
        backgroundColor:"#F0F5FA",
        justifyContent:"center",
        alignItems:"center"
    },
    label:{
        marginTop: vs(10),
        textAlign:"center",
        fontSize: s(14),
        fontWeight:"400",
        color:"#464E57"
    },
    selectedCard:{
      borderColor:"#FF7622",
      borderWidth:s(2),
      backgroundColor:"#fff"
    },
    CardCheckMarkContainer:{
        height:vs(24),
        width:s(24),
        backgroundColor:"#FF7622",
        borderRadius:s(12),
        borderColor:"#fff",
        borderWidth: s(2),
        position:"absolute",
        zIndex:1,
        top:vs(-8),
        right: s(-10),
        justifyContent:"center",
        alignItems:"center",
    }

})