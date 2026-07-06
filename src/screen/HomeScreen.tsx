import { StyleSheet, Text, View, FlatList,  } from 'react-native'
import {vs} from "react-native-size-matters";
import {s} from "react-native-size-matters";
import TopTab from '../Component/TopTab';
import MeditationsComponent from '../Component/MeditationsComponent';
import { dummydata } from '../assets/data/data';


const HomeScreen = () => {
  return (
    <View style={{marginTop: vs(50) , marginStart:s(16)}}>
      <Text style={styles.ScreenTitle}>Meditations</Text>

      <Text style={styles.Text}>Lorem Ipsum is simply dummy text</Text>
      <TopTab />
      <FlatList 
        data = {dummydata}
        keyExtractor={item => item.id}
        renderItem={({item})=> <MeditationsComponent  imageURI={item.Image} title={item.Title} date={item.date}/>}
        showsVerticalScrollIndicator = {false}
        numColumns={2}
        columnWrapperStyle={{
          marginBottom: vs(13),
          justifyContent:"space-between"
        }}
      />
    </View>
    
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    ScreenTitle:{
        fontSize: s(20),
        color:"#1D150F",
        fontWeight:"semibold",
        marginBottom: vs(6),
    },
    Text:{
       color:"#2C2016",
       fontSize: s(14),
       marginBottom: s(16),
    },
})