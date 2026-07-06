import {
  StyleSheet,
  SafeAreaView,
  Text,
  ImageBackground,
  View,
} from "react-native";
import React from "react";
import { vs } from "react-native-size-matters";
import { s } from "react-native-size-matters";
import BankCardButton from "./src/Component/BankCardButton";

const StartScreen = () => {
  return (
    <ImageBackground
      source={require("./src/assets/Images/started.jpg")}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>
          You want {"\n"} Authentic, here {"\n"} you go!
        </Text>
        <Text style={styles.subtitle}>Find it here, buy it now!</Text>
      </SafeAreaView>
      <View style={styles.buttonContainer}>
        <BankCardButton title={"Get Started"} icon={""} backgroundColor={"#F83758"} fontSize={s(23)} fontWeight="600" color="#FFFFFF"/>
      </View>
    </ImageBackground>
  );
};
export default StartScreen;

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: s(20),
  },

  title: {
    fontSize: 34,
    fontWeight: "600",
    color: "#FFFFFF",
    letterSpacing: s(1),
    marginBottom:vs(0),
    textAlign: "center",
  },

  subtitle: {
    fontSize: s(14),
    color: "#F2F2F2",
    textAlign: "center",
    fontWeight: "400",
    letterSpacing: s(1),
    marginTop: vs(5),
    
  },
  buttonContainer: {
    marginTop: vs(5),
    marginBottom: vs(60),
  },
});
