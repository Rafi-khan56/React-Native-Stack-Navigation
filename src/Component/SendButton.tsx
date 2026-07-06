import { StyleSheet, Text, TouchableOpacity,  } from 'react-native'
import {s} from "react-native-size-matters"
import SendIcon from '../assets/SendIcon'


const SendButton = () => {
  return (
    <TouchableOpacity style={styles.circle}>
      <SendIcon />
    </TouchableOpacity>
  )
}

export default SendButton

const styles = StyleSheet.create({
    circle:{
        height: s(46),
        width: s(46),
        backgroundColor:"#1077AF",
        borderRadius: s(40),
        justifyContent:"center",
        alignItems:"center"
    }
})