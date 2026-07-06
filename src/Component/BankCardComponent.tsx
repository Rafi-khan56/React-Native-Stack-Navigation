import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { vs } from "react-native-size-matters";
import { s } from "react-native-size-matters";
import { BankCardIcon } from "../assets/SvgLogo";

const BankCardComponent = () => {
  return (
    <View style={styles.Container}>
      <View style={styles.CardContainer}>
        <BankCardIcon />
      </View>
      <Text style={styles.BankTitle}>No master card added</Text>
      <Text style={styles.BankCardTxt}>
        You can add a mastercard and {"\n"} save it for later
      </Text>
    </View>
  );
};

export default BankCardComponent;

const styles = StyleSheet.create({
  Container: {
    height: vs(257),
    backgroundColor: "#F7F8F9",
    borderRadius: s(12),
    marginTop: vs(20),
    marginLeft:s(30),
    right:s(20)
  },
  CardContainer: {
    alignItems: "center",
    paddingTop: vs(25),
  },
  BankTitle: {
    fontSize: s(16),
    fontWeight: "700",
    color: "#32343E",
    textAlign: "center",
    paddingTop: vs(10),
  },
  BankCardTxt:{
    fontSize:s(15),
    fontWeight:"400",
    textAlign:"center",
    paddingTop: vs(10),
    letterSpacing:s(0.5),
    lineHeight:  vs(24)
  }
});
