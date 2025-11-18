import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Animated } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const getStoryStyles = (theme) => StyleSheet.create({
  story: {
    alignItems: 'center',
    width: 70,
  },
  storyCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    padding: 3,
    marginBottom: 6,
    position: 'relative',
  },
  gradientBorder: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 34,
    borderWidth: 2.5,
    borderColor: theme.colors.heart,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 31,
    backgroundColor: theme.colors.borderLight,
  },
  username: {
    fontSize: 11,
    color: theme.colors.text,
    maxWidth: 70,
    fontWeight: '500',
  },
});

const getStyles = (theme) => StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.border,
    paddingVertical: 14,
  },
  storiesContainer: {
    paddingHorizontal: 12,
  },
});

const StoryItem = ({ user, index, theme }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const styles = getStoryStyles(theme);

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 50,
      friction: 6,
      delay: index * 50,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.story,
        index > 0 && { marginLeft: 12 },
        {
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <TouchableOpacity activeOpacity={0.8}>
        <View style={styles.storyCircle}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <View style={styles.gradientBorder} />
        </View>
        <Text style={styles.username} numberOfLines={1}>
          {user.username}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const StoriesBar = ({ users }) => {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.storiesContainer}
      >
        {users.map((user, index) => (
          <StoryItem key={user.id} user={user} index={index} theme={theme} />
        ))}
      </ScrollView>
    </View>
  );
};

export default StoriesBar;
