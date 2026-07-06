import { StyleSheet, Text, View } from "react-native";
import { s } from "react-native-size-matters";
import SendButton from "./SendButton";
import React, {FC} from "react";

interface SocialSection{
  title: string,
  icon: React.ReactNode,
}

const  SocialSection: FC<SocialSection>  = ({ title, icon }) => {
  return (
    <View style={styles.Container}>
      {/* <SocialCircle /> */}
      <View style={styles.Circle}>
        {icon}
      </View>
      <Text style={styles.text}>{title}</Text>
      <SendButton />
    </View>
  );
};

export default SocialSection;

const styles = StyleSheet.create({
  Container: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: s(1),
    borderBottomColor: "#E4E6E8",
    paddingVertical: s(17),
    justifyContent:"center"
    
  },
  text: {
    flex: s(1),
    color: "#8083A3",
    marginStart: s(12),
    fontSize: s(15),
  },
   Circle:{
        height: s(46),
         width: s(46),
        backgroundColor:"#fff",
        justifyContent:"center",
        alignItems:"center",
        borderRadius: s(40),
        borderWidth: s(1),
        borderColor:"#E4E6E8",
},

})
