import { StyleSheet, View, Text} from "react-native";
import { vs } from "react-native-size-matters";
import { s } from "react-native-size-matters";
import UserAvatar from "../Component/UserAvatar";
import BackButton from "../Component/BackButton";
import SocialSection from "../Component/SocialSection";
import {FontAwesome, Entypo, FontAwesome6,FontAwesome5} from "@expo/vector-icons";




const ContactScreen = () => {
  return (
    <View style={{ marginTop: s(50),  paddingHorizontal:s(17)}}>
      <View style={styles.header}>
        <BackButton />
        <UserAvatar />
      </View>

       <Text style={styles.ScreenText}>Contact Us</Text>   

      <View style={styles.SocialContainer}>
        <Text style={styles.SocialTitle}>Social Media Platforms</Text>
        <SocialSection icon={<FontAwesome name="whatsapp" size={24} color="#1077AF"  />} title={"Whats App"}/>
        <SocialSection icon={<Entypo name="twitter" size={24} color="#1077AF" />} title={"Twitter"}/>
        <SocialSection icon={<Entypo name="instagram" size={24} color="#1077AF" />} title={"Instagram"}/>
        <SocialSection icon={<FontAwesome6 name="snapchat" size={24} color="#1077AF" />} title={"Snap Chat"}/>
        <SocialSection icon={<FontAwesome5 name="tiktok" size={24} color="#1077AF" />} title={"Tik Tok"}/>
        </View>
    </View>
  );
};

export default ContactScreen;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
   SocialContainer:{
     backgroundColor:"#F5F5FA",
     paddingHorizontal: s(15),
     borderRadius: s(14),
     paddingVertical: vs(15),
     marginTop: s(21),
   },
   SocialTitle:{
     fontSize: s(16),
     color:"#000000",
     fontWeight:"semibold",
   },
   ScreenText:{
     fontSize: s(30),
     fontWeight:"semibold",
     paddingTop: vs(26),
     marginStart: s(19)
   }
});
