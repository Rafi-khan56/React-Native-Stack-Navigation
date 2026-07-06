import { StyleSheet, Text, View, FlatList } from "react-native";
import { CashIcon, VisaIcon, Mastercard, Paypal } from "../assets/SvgLogo";
import PayMethodCard from "./PayMethodCard";
import { s } from "react-native-size-matters";
import { useState } from "react";
import BankCardComponent from "./BankCardComponent";

const paymentIcons = [
  { label: "cash", icon: <CashIcon /> },
  { label: "Visa", icon: <VisaIcon /> },
  { label: "Mastercard", icon: <Mastercard /> },
  { label: "Paypal", icon: <Paypal /> },
];

const PaymentCardList = () => {
  const [Selected, setSelected] = useState("Visa");
  return (
    <View>
      <FlatList
        data={paymentIcons}
        keyExtractor={(item) => item.label}
        renderItem={({ item }) => (
          <PayMethodCard
            onPress={() => setSelected(item.label)}
            isSelected={Selected === item.label}
            title={item.label}
            icon={item.icon}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: s(15), paddingHorizontal: s(24) }}
      />
    </View>
  );
};

export default PaymentCardList;

const styles = StyleSheet.create({});
