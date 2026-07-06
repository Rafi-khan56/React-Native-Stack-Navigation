import { StyleSheet,  View } from 'react-native'
import SvgLogo  from '../assets/SvgLogo'
import SunLogo from '../assets/SunLogo'

const SplashScreen2 = () => {
  return (
    <View style={styles.container}>
       <SvgLogo />
       <SunLogo  style={styles.SunImage}/>
      </View>
  )
}

export default SplashScreen2

const styles = StyleSheet.create({
 container:{
     backgroundColor: "#FFFFFF",
     justifyContent:"center",
     alignItems:"center",
     flex:1,
 },
 SunImage:{
  position: "absolute",
  right:0,
  bottom: 0,
 }
  
})