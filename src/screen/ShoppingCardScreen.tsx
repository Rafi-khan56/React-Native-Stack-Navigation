import { StyleSheet, View, Text } from "react-native";
import React from "react";
import { vs, s, moderateScale } from "react-native-size-matters";
import { DrawanIcon, GreetingIcon, SearchIcon } from "../assets/SvgLogo";
import DiscountCardList from "../Component/DiscoundCardList";
import CategoriesComponents from "../Component/CategoriesComponents";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import ProductCard from "../Component/ProductCard";
import ProductCardsComponent from "../Component/ProductCardComponent";


const ShoppingCardScreen = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconCenter}>
          <DrawanIcon />
        </View>
        <View style={styles.searchBtn}>
          <SearchIcon />
        </View>
      </View>

      {/* Greeting */}
      <View style={styles.greetingRow}>
        <View style={styles.greetingTexts}>
          <Text style={styles.greetingTitle}>Hello, Fola </Text>
          <GreetingIcon />
        </View>
        <Text style={styles.greetingSubtitle}>Let’s start shopping!</Text>
      </View>
      <DiscountCardList />

      {/* Categories */}
      <View style={styles.CategoriesTxt}>
        <Text style={{ fontSize: moderateScale(20), fontWeight: "600" }}>
          Top Categories
        </Text>
        <Text
          style={{
            fontSize: moderateScale(16),
            fontWeight: "500",
            color: "#F17547",
          }}
        >
          See All
        </Text>
      </View>
       <View style={{ paddingTop: vs(20), left: s(15), right: s(8), flexDirection:"row", }}>
        <CategoriesComponents/>
      </View> 
      <ProductCardsComponent />
    </View>
  );
};

export default ShoppingCardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  header: {
    paddingTop: vs(20),
    paddingHorizontal: s(15),
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: vs(24),
  },
  iconCenter: {
    justifyContent: "center",
    alignItems: "center",
  },
  searchBtn: {
    width: s(41),
    height: s(41),
    backgroundColor: "#D9D9D940",
    borderRadius: s(50),
    alignItems: "center",
    justifyContent: "center",
  },

  greetingRow: {
    paddingHorizontal: s(15),
    marginBottom: vs(20),
    gap: s(10),
  },
  greetingTexts: {
    flexDirection: "row",
    alignItems: "center",
  },
  greetingTitle: {
    fontSize: moderateScale(20),
    fontWeight: "800",
    color: "#1A1A2E",
    letterSpacing: 0.2,
  },
  greetingSubtitle: {
    fontSize: moderateScale(12),
    color: "#9E9E9E",
    fontWeight: "600",
  },
  CategoriesTxt: {
    paddingTop: vs(10),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: s(15),
    paddingRight: s(8),
  },
});
