import { StyleSheet, FlatList  } from 'react-native'
import React from 'react'
import ProductCard from './ProductCard';
import {s,vs} from "react-native-size-matters"
const products = [
  { id: '1', image: 'https://picsum.photos/id/1011/200/200', title: 'Nike Air Max', price: '$120', discountPrice: '$240' },
  { id: '2', image: 'https://picsum.photos/id/1012/200/200', title: 'Adidas Ultraboost', price: '$110', discountPrice: '$220' },
  { id: '3', image: 'https://picsum.photos/id/1015/200/200', title: 'Puma RS-X', price: '$90', discountPrice: '$180' },
  { id: '4', image: 'https://picsum.photos/id/1016/200/200', title: 'New Balance 574', price: '$85', discountPrice: '$170' },
];
 const  ProductCardsComponent = ()=>{
  return(
     <FlatList
       data={products}
       keyExtractor={(item)=>item.id}
       numColumns={2}
       showsVerticalScrollIndicator={true}
       contentContainerStyle={styles.listContent}
       columnWrapperStyle={styles.columnWrapper}
       
       renderItem={({item})=>(
        <ProductCard 
        image={item.image}
        title={item.title}
        price={item.price}
        discountPrice={item.discountPrice}
       />
       ) }
     />
  )}

export default ProductCardsComponent

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: s(15),
    paddingTop: vs(20),
    paddingBottom: vs(20),
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: vs(15),
  },
})