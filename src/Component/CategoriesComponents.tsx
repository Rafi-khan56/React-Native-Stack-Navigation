import { StyleSheet, View, FlatList } from 'react-native'
import React from 'react'
import { vs, s } from "react-native-size-matters";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

const Categories = [
  { id: '1', backgroundColor: '#F17547', icon: <MaterialIcons name="watch" size={24} color="#FFFF" /> },
  { id: '2', backgroundColor: '#F2F2F2', icon: <Ionicons name="shirt-sharp" size={24} color="#00000066" /> },
  { id: '3', backgroundColor: '#F2F2F2', icon: <FontAwesome6 name="lock" size={24} color="#00000066" /> },
  { id: '4', backgroundColor: '#F2F2F2', icon: <MaterialCommunityIcons name="shoe-sneaker" size={24} color="#00000066" /> },
  { id: '5', backgroundColor: '#F2F2F2', icon: <FontAwesome5 name="glasses" size={24} color="#00000066" /> },
];

// New small component for a single category item
const CategoriesCard = ({ backgroundColor, icon }: { backgroundColor: string; icon: React.ReactNode }) => {
  return (
    <View style={[styles.cardContainer, { backgroundColor }]}>
      {icon}
    </View>
  );
};

const CategoriesComponents = () => {
  return (
    <FlatList
      data={Categories}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.categoriesListContent}
      renderItem={({ item }) => (
        <CategoriesCard
          backgroundColor={item.backgroundColor}
          icon={item.icon}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ width: s(25) }} />}
    />
  )
}

export default CategoriesComponents

const styles = StyleSheet.create({
  categoriesListContent: {
    paddingHorizontal: s(15),
    alignItems: 'center',
    marginTop: vs(12),
  },
  cardContainer: {
    width: s(48),
    height: s(48),
    borderRadius: s(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
})