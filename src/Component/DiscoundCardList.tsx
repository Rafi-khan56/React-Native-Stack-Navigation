import { StyleSheet, View,FlatList, } from 'react-native'
import React from 'react';
import {s} from "react-native-size-matters"
import ShoppingCardComponent from '../Component/ShoppingCardComponent';

interface CardItem {
  id: string;
  title: string;
  btnColor: string;
  color: string;
}

const Cards: CardItem[] = [
  { id: '1', title: 'GET NOW',  btnColor: '#FFFFFF', color: '#F17547', backgroundColor:'#F17547' },
  { id: '2', title: 'SHOP NOW', btnColor: '#50D63B', color: '#FFFF', backgroundColor:"#1383F1" },
];

const DiscountCardList = () => {
    const renderItem = ({ item }: { item: CardItem }) => (
        <View style={styles.cardWrapper}>
          <ShoppingCardComponent
            title={item.title}
            btnColor={item.btnColor}
            color={item.color}
            backgroundColor={item.backgroundColor} 
          />
        </View>
      );
  return (
    <View style={styles.Container}>
       {/* Horizontal FlatList */}
            <FlatList
              data={Cards}
              keyExtractor={(item) => item.id}
              renderItem={renderItem}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
               snapToInterval={s(280) + s(16)}
              snapToAlignment="start"
              decelerationRate="fast"
            />
      
    </View>
  )
}

export default DiscountCardList

const styles = StyleSheet.create({
    Container:{
    
    backgroundColor: '#FAFAFA',
    },
    listContent: {
        paddingLeft: s(15),
        paddingRight: s(8),
        alignItems:"flex-start"
      },
      cardWrapper: {
        marginRight: s(16),
      },
})