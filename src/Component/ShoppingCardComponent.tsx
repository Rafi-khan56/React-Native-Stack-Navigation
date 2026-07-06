import React, { FC } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

interface ShoppingCardProps {
  title: string;
  color: string;
  btnColor: string;
  backgroundColor: string;
}

const ShoppingCardComponent: FC<ShoppingCardProps> = ({ title, btnColor, color, backgroundColor}) => {
  return (
    <View style={[styles.card, {backgroundColor}]}>
      {/* Left Content */}
      <View style={[styles.leftContent, ]}>
        <Text style={styles.title}>20% OFF DURING THE{'\n'}WEEKEND</Text>
         <Text style={styles.badge}>LIMITED OFFER</Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: btnColor }]}
          activeOpacity={0.85}
        >
          <Text style={[styles.buttonText, { color }]}>{title}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ShoppingCardComponent;

const styles = StyleSheet.create({
  card: {
    width: scale(280),
    height: verticalScale(130),
    borderRadius: moderateScale(20),
    flexDirection: 'row',
    overflow: 'hidden',
    paddingLeft: scale(18),
    paddingVertical: verticalScale(16),
    shadowColor: '#F17547',
    shadowOffset: { width: 0, height: verticalScale(8) },
    shadowOpacity: 0.45,
    shadowRadius: moderateScale(16),
    elevation: 10,
  },
  leftContent: {
    flex: 1,
    justifyContent: 'space-between',
    zIndex: 2,
  },
  badge: {
    fontSize: moderateScale(8),
    fontWeight: '700',
    color: 'rgba(255,255,255,0.75)',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: moderateScale(13.5),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.2,
    lineHeight: moderateScale(19),
    marginTop: verticalScale(2),
  },
  button: {
    width: scale(80),
    height: verticalScale(34),
    borderRadius: moderateScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    fontSize: moderateScale(12),
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  
});