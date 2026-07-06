import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { vs, s } from "react-native-size-matters";
import Ionicons from '@expo/vector-icons/Ionicons';




interface ProductCardProps {
  image: string;
  title: string;
  price: string;
  discountPrice: string;
  discount?: string;
}

const ProductCard = ({
  image,
  title,
  price,
  discountPrice,
  discount = '50% OFF',
}: ProductCardProps) => {
  return (
    <View style={styles.container}>
      {/* Top row: discount badge + heart icon */}
      <View style={styles.topRow}>
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{discount}</Text>
        </View>
        <TouchableOpacity style={styles.heartButton}>
          <Ionicons name="heart-outline" size={18} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Product image */}
      <Image source={{ uri: image }} style={styles.productImage} resizeMode="contain" />

      {/* Title */}
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      {/* Price row */}
      <View style={styles.priceRow}>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.discountPrice}>{discountPrice}</Text>
      </View>
    </View>
  )
} 


export default ProductCard

const styles = StyleSheet.create({
    container: {
    height: vs(204),
    width: s(155),
    backgroundColor: '#F2F2F2',
    borderRadius: s(16),
    padding: s(10),
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  discountBadge: {
    width: s(55),
    height: vs(38),
    borderRadius: s(10),
    backgroundColor: '#F17547',
    justifyContent: 'center',
    alignItems: 'center',
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: s(11),
    fontWeight: '700',
  },
  heartButton: {
    width: s(32),
    height: s(32),
    borderRadius: s(16),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width:"100%",
    height: vs(70),
    alignSelf: 'center',
  },
  title: {
    fontSize: s(13),
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
    marginTop: vs(6),
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: vs(6),
  },
  price: {
    fontSize: s(13),
    fontWeight: '700',
    color: '#000000',
  },
  discountPrice: {
    fontSize: s(11),
    color: '#999999',
    textDecorationLine: 'line-through',
  },
})