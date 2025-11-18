import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import VerificationButton from './VerificationButton';
import { useTheme } from '../contexts/ThemeContext';

const { width } = Dimensions.get('window');

const PostCard = ({ post, index, onCommentPress }) => {
  const theme = useTheme();
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const [verificationStatus, setVerificationStatus] = useState(post.verification);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(20)).current;
  const heartScale = useRef(new Animated.Value(1)).current;
  const imageOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entry animation with stagger
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 50,
        useNativeDriver: true,
      }),
      Animated.spring(translateYAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        delay: index * 50,
        useNativeDriver: true,
      }),
    ]).start();

    // Image fade in
    Animated.timing(imageOpacity, {
      toValue: 1,
      duration: 600,
      delay: index * 50 + 200,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);

    // Heart animation
    Animated.sequence([
      Animated.spring(heartScale, {
        toValue: 1.3,
        friction: 2,
        tension: 100,
        useNativeDriver: true,
      }),
      Animated.spring(heartScale, {
        toValue: 1,
        friction: 2,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleVerificationToggle = () => {
    if (verificationStatus === 'unverified') {
      // Randomly select either 'true' or 'fake'
      const randomStatus = Math.random() < 0.5 ? 'fake' : 'true';
      setVerificationStatus(randomStatus);
    } else {
      // Return to unverified if already verified
      setVerificationStatus('unverified');
    }
  };

  const formatLikes = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const styles = getStyles(theme);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: translateYAnim }],
        },
      ]}
    >
      {/* Post Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
          </View>
          <View style={styles.userDetails}>
            <Text style={styles.username}>{post.user.username}</Text>
            <Text style={styles.location}>{post.user.location}</Text>
          </View>
        </View>
        <VerificationButton
          status={verificationStatus}
          onPress={handleVerificationToggle}
        />
      </View>

      {/* Post Image */}
      <Animated.View style={{ opacity: imageOpacity }}>
        <Image source={{ uri: post.image }} style={styles.image} />
      </Animated.View>

      {/* Post Actions */}
      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={handleLike} style={styles.actionButton}>
            <Animated.View style={{ transform: [{ scale: heartScale }] }}>
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={28}
                color={isLiked ? theme.colors.heart : theme.colors.icon}
              />
            </Animated.View>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.actionButton, styles.actionButtonSpacing]}
            onPress={() => onCommentPress && onCommentPress(post.id)}
          >
            <Ionicons name="chatbubble-outline" size={26} color={theme.colors.icon} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.actionButtonSpacing]}>
            <Ionicons name="paper-plane-outline" size={26} color={theme.colors.icon} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="bookmark-outline" size={26} color={theme.colors.icon} />
        </TouchableOpacity>
      </View>

      {/* Likes Count */}
      <Text style={styles.likes}>{formatLikes(likes)} likes</Text>

      {/* Caption */}
      <View style={styles.captionContainer}>
        <Text style={styles.caption}>
          <Text style={styles.username}>{post.user.username} </Text>
          {post.caption}
        </Text>
      </View>

      {/* Timestamp */}
      <Text style={styles.timestamp}>{post.timestamp}</Text>
    </Animated.View>
  );
};

const getStyles = (theme) => StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    marginBottom: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.colors.border,
    paddingBottom: 16,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: theme.isDarkMode ? 0.3 : 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    borderColor: theme.colors.heart,
    padding: 1.5,
    marginRight: 12,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 17,
  },
  userDetails: {
    flex: 1,
  },
  username: {
    fontWeight: '600',
    fontSize: 14,
    color: theme.colors.text,
    letterSpacing: 0.2,
  },
  location: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  image: {
    width: width,
    height: width,
    backgroundColor: theme.colors.borderLight,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  leftActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 6,
    borderRadius: 20,
  },
  actionButtonSpacing: {
    marginLeft: 12,
  },
  likes: {
    fontWeight: '600',
    fontSize: 14,
    paddingHorizontal: 16,
    marginBottom: 6,
    color: theme.colors.text,
  },
  captionContainer: {
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  caption: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 20,
  },
  timestamp: {
    fontSize: 11,
    color: theme.colors.textTertiary,
    paddingHorizontal: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

export default PostCard;
