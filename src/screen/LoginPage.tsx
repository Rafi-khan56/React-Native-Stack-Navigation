import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { Feather, AntDesign, FontAwesome } from '@expo/vector-icons';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Welcome{'\n'}Back!</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>

          {/* Email / Username Input */}
          <View style={styles.inputWrapper}>
            <Feather
              name="user"
              size={moderateScale(20)}
              color="#B0B0B0"
              style={styles.inputIconLeft}
            />
            <TextInput
              style={styles.input}
              placeholder="Username or Email"
              placeholderTextColor="#B0B0B0"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputWrapper}>
            <Feather
              name="lock"
              size={moderateScale(20)}
              color="#B0B0B0"
              style={styles.inputIconLeft}
            />
            <TextInput
              style={[styles.input, styles.inputPassword]}
              placeholder="Password"
              placeholderTextColor="#B0B0B0"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(prev => !prev)}
              style={styles.eyeButton}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Feather
                name={showPassword ? 'eye' : 'eye-off'}
                size={moderateScale(20)}
                color="#B0B0B0"
              />
            </TouchableOpacity>
          </View>

          {/* Forgot Password */}
          <View style={styles.forgotRow}>
            <TouchableOpacity>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          <TouchableOpacity style={styles.loginButton} activeOpacity={0.85}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>  OR Continue with  </Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Login Buttons */}
          <View style={styles.socialRow}>
            {/* Google */}
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
              <AntDesign name="google" size={moderateScale(22)} color="#EA4335" />
            </TouchableOpacity>

            {/* Apple */}
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
              <AntDesign name="apple1" size={moderateScale(22)} color="#000000" />
            </TouchableOpacity>

            {/* Facebook */}
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
              <FontAwesome name="facebook" size={moderateScale(22)} color="#1877F2" />
            </TouchableOpacity>
          </View>

          {/* Sign Up */}
          <View style={styles.signUpRow}>
            <Text style={styles.signUpBaseText}>Create An Account  </Text>
            <TouchableOpacity>
              <Text style={styles.signUpLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: scale(28),
    paddingBottom: verticalScale(32),
  },

  // ── Header ──────────────────────────────────────────────
  header: {
    marginTop: verticalScale(52),
    marginBottom: verticalScale(36),
    alignItems: 'flex-start',
  },
  welcomeText: {
    fontSize: moderateScale(38),
    fontWeight: '800',
    color: '#1A1A2E',
    letterSpacing: -0.5,
    lineHeight: moderateScale(46),
  },
 

  // ── Form ────────────────────────────────────────────────
  form: {
    flex: 1,
  },

  // Input
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F5',
    borderRadius: moderateScale(14),
    marginBottom: verticalScale(16),
    paddingHorizontal: scale(14),
    height: verticalScale(54),
  },
  inputIconLeft: {
    marginRight: scale(10),
  },
  input: {
    flex: 1,
    fontSize: moderateScale(15),
    color: '#1A1A2E',
    height: '100%',
  },
  inputPassword: {
    paddingRight: scale(8),
  },
  eyeButton: {
    padding: scale(2),
  },

  // Forgot
  forgotRow: {
    alignItems: 'flex-end',
    marginBottom: verticalScale(28),
    marginTop: verticalScale(-4),
  },
  forgotText: {
    fontSize: moderateScale(13.5),
    color: '#FF4D8D',
    fontWeight: '600',
  },

  // Login Button
  loginButton: {
    backgroundColor: '#FF4D8D',
    borderRadius: moderateScale(14),
    height: verticalScale(54),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF4D8D',
    shadowOffset: { width: 0, height: verticalScale(6) },
    shadowOpacity: 0.35,
    shadowRadius: moderateScale(12),
    elevation: 6,
    marginBottom: verticalScale(32),
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: moderateScale(16),
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Divider
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(24),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    fontSize: moderateScale(13),
    color: '#AAAAAA',
    fontWeight: '500',
  },

  // Social
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: scale(20),
    marginBottom: verticalScale(36),
  },
  socialButton: {
    width: moderateScale(58),
    height: moderateScale(58),
    borderRadius: moderateScale(29),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.08,
    shadowRadius: moderateScale(8),
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },

  // Sign Up
  signUpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpBaseText: {
    fontSize: moderateScale(14),
    color: '#888888',
  },
  signUpLink: {
    fontSize: moderateScale(14),
    color: '#FF4D8D',
    fontWeight: '700',
  },
});