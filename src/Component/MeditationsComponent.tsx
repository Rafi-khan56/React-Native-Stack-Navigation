import { StyleSheet, View , Text, Dimensions} from 'react-native'
import React from 'react'
import {s} from "react-native-size-matters"
import {vs} from "react-native-size-matters"
import { ImageBackground } from 'react-native'
import { VideoComponent } from '../assets/SvgLogo'
import {FC} from "react"

const PhoneWidth = Dimensions.get("window").width;
const CardWidth = (PhoneWidth - s(11)*3)/2;

interface Meditations{
  imageURI: string,
  title: string,
  date: number
}
const MeditationsComponent: FC <Meditations>= ({imageURI, title, date}) => {
  return (
    <ImageBackground   source={{uri:imageURI}}       
    style={styles.ImageContainer} imageStyle={styles.Image}>
    <View style={styles.LiveBadge}>
      <Text style={styles.LiveText}>Live</Text>
    </View>
      <View  style={styles.overlay}/>
    <View style={styles.CardContent}>
      <Text style={styles.Title}>{title}</Text>

      <View style={styles.IconCard}>
        <VideoComponent />
        <Text style={styles.date}>{date}</Text>
      </View>
     </View>

     
    </ImageBackground>
  )
}

export default MeditationsComponent

const styles = StyleSheet.create({
  ImageContainer:{
    height: vs(161),
    width: s(CardWidth),
    borderRadius:s(12),
    overflow:"hidden",
  
  },
  Image:{
    height:"100%",
    width:"100%",
    resizeMode:"cover",
    opacity:.7,
  },
  CardContent:{
  position:"absolute",
  bottom:s(10),
  },
  Title:{
    fontFamily:"Montserrat",
    fontSize: s(17),
    fontWeight:"600",
    color:"#034",
    start: s(20),
  },
  overlay:{
    ...StyleSheet.absoluteFillObject,
     backgroundColor: "rgba(0,0,0,0.50)",
  },
  IconCard:{
    flexDirection:"row",
    alignItems:"center"
  },
  date:{
    fontSize: s(12),
    fontWeight:"500",
    start:s(10),
  },
  LiveBadge:{
     height: vs(22),
     width: s(39),
     backgroundColor:"#E41111",
     borderRadius: s(12),
     top:vs(6),
     position:"absolute",
     right: s(15),
     justifyContent:"center",
     alignItems:"center"
  },
  LiveText:{
    fontSize: s(11),
    fontWeight:"600",
    color:"#FFFFFF"
  }

})