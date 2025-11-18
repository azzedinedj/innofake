import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const theme = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const styles = getStyles(theme);

  return (
    <Animated.View
      style={[
        styles.header,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <Text style={styles.logo}>Innofake</Text>
      <View style={styles.iconsContainer}>
        <TouchableOpacity style={styles.iconButton} onPress={theme.toggleTheme}>
          <Ionicons 
            name={theme.isDarkMode ? "sunny" : "moon"} 
            size={24} 
            color={theme.colors.icon} 
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="heart-outline" size={24} color={theme.colors.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="chatbubble-outline" size={24} color={theme.colors.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="paper-plane-outline" size={24} color={theme.colors.icon} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const getStyles = (theme) => StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 50,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.border,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: theme.isDarkMode ? 0.3 : 0.05,
    shadowRadius: 2,
    elevation: 2,
    zIndex: 10,
  },
  logo: {
    fontSize: 30,
    fontWeight: '800',
    color: theme.colors.text,
    letterSpacing: 1,
  },
  iconsContainer: {
    flexDirection: 'row',
  },
  iconButton: {
    padding: 6,
    marginLeft: 12,
    borderRadius: 20,
  },
});

export default Header;
