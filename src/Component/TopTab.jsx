import { use, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {vs} from "react-native-size-matters";
import {s} from "react-native-size-matters";

const TopTab = () => {
    const tabsArray = ["Live" , "Recoded"];
    const  Active_BG = "#75563B";
    

    const [activeTab, setActiveTab] = useState("Live");
  return (
    <View style={styles.Container}>
     {
        tabsArray.map((tabName)=>{
          const isActive = activeTab === tabName ;
         return <TouchableOpacity style={[styles.TabButton , isActive && {backgroundColor:Active_BG}]} onPress={() => setActiveTab(tabName)}>
                 <Text style={isActive ? styles.activeText : styles.InactiveText}>
                    {tabName}
                    </Text>
            </TouchableOpacity>
        })
     }
    </View>
  )
}
export default TopTab

const styles = StyleSheet.create({
    Container:{
        backgroundColor:"#F5F5F4",
        height: vs(48),
        borderRadius:s(12),
        flexDirection:"row",
        alignItems:"center",
        marginRight: s(10),
        padding: s(4)
    },
    TabButton:{
        height: vs(40),
        flex:1,
        borderRadius: s(8),
        justifyContent:"center",
        alignItems:"center",
    },
    activeText:{
      fontSize: s(14),
      fontWeight:"SemiBold",
       color:"#FFFFFF",
    },
    InactiveText:{
    fontSize: s(14),
      fontWeight:"SemiBold",
      color:"#2C2016",
  }
})