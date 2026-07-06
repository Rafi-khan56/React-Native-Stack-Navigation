import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BackButton from '../Component/BackButton'
import {vs} from "react-native-size-matters"
import {s} from "react-native-size-matters"
import PaymentCardList from '../Component/PaymentCardList'
import BankCardComponent from '../Component/BankCardComponent'
import PriceComponent from '../Component/PriceComponent'
import AntDesign from '@expo/vector-icons/AntDesign';
import ButtonComponent from "../Component/BankCardButton"





const PaymentScreen = () => {
  return (
    <>
    <View style={{flexDirection:"row" ,  alignItems:"center", marginTop: vs(20)}}>
     <View>
      < BackButton />
     </View>
     <Text style={styles.text}>Payment</Text>
    
    </View>
    <PaymentCardList/>
    
    <BankCardComponent />
    <ButtonComponent  icon={<AntDesign name="plus" size={24} color="#FF7622" /> } title={"Add New"} fontSize={s(14)} fontWeight="700" color='#FF7622' backgroundColor='#F0F5FA' />
     <PriceComponent /> 
     <ButtonComponent  title={"Pay & Confirm"} icon={""} fontSize={s(14)} fontWeight="700" color='#FFFFFF' backgroundColor="#FF7622"/>

    </>
  )
}

export default PaymentScreen

const styles = StyleSheet.create({
    text:{
        start:20,
        fontSize: s(17),
        fontWeight:"400",
        color:"#181C2E"
    },
    
})