import React, { useState, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

const NavItem = ({ name, outlineName, isActive, onPress, index, theme }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 50,
        useNativeDriver: true,
      }),
    ]).start();
    onPress();
  };

  let iconName;
  if (name === 'home') {
    iconName = isActive ? 'home' : 'home-outline';
  } else if (name === 'chatbubble') {
    iconName = isActive ? 'chatbubble' : 'chatbubble-outline';
  } else if (name === 'reels') {
    iconName = isActive ? 'film' : 'film-outline';
  } else {
    iconName = outlineName;
  }
  const size = name === 'add' ? 32 : 26;

  const styles = getNavItemStyles(theme);

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
      <Animated.View
        style={[
          styles.navItem,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Ionicons
          name={iconName}
          size={size}
          color={isActive ? theme.colors.text : theme.colors.iconSecondary}
          style={isActive && styles.activeIcon}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

const BottomNav = ({ currentPage, onPageChange }) => {
  const theme = useTheme();
  const navItems = [
    { name: 'home', outlineName: 'home-outline', page: 'home' },
    { name: 'search', outlineName: 'search-outline', page: 'search' },
    { name: 'reels', outlineName: 'film-outline', page: 'reels' },
    { name: 'heart', outlineName: 'heart-outline', page: 'likes' },
    { name: 'chatbubble', outlineName: 'chatbubble-outline', page: 'messages' },
  ];

  const handlePress = (page) => {
    if (page === 'add') {
      // You can add new post functionality here
      return;
    }
    onPageChange(page);
  };

  const styles = getBottomNavStyles(theme);

  return (
    <View style={styles.container}>
      {navItems.map((item, index) => (
        <NavItem
          key={item.name}
          name={item.name}
          outlineName={item.outlineName}
          isActive={currentPage === item.page}
          onPress={() => handlePress(item.page)}
          index={index}
          theme={theme}
        />
      ))}
    </View>
  );
};

const getNavItemStyles = (theme) => StyleSheet.create({
  navItem: {
    padding: 8,
    borderRadius: 20,
  },
  activeIcon: {
    transform: [{ scale: 1.1 }],
  },
});

const getBottomNavStyles = (theme) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderTopWidth: 0.5,
    borderTopColor: theme.colors.border,
    paddingVertical: 12,
    paddingBottom: 30,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: theme.isDarkMode ? 0.3 : 0.05,
    shadowRadius: 3,
    elevation: 5,
  },
});

export default BottomNav;
