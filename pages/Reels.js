import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { reels } from '../data';
import VerificationButton from '../components/VerificationButton';
import { useTheme } from '../contexts/ThemeContext';

const { width, height } = Dimensions.get('window');

const getReelItemStyles = (theme) =>
  StyleSheet.create({
    reelContainer: {
      width,
      height: height - 100,
      position: 'relative',
    },
    video: {
      width: '100%',
      height: '100%',
      backgroundColor: '#000',
    },
    overlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 200,
      backgroundColor: 'rgba(0,0,0,0.3)',
    },
    rightActions: {
      position: 'absolute',
      right: 12,
      bottom: 100,
      alignItems: 'center',
    },
    actionItem: {
      alignItems: 'center',
      marginBottom: 24,
    },
    actionButton: {
      marginBottom: 4,
    },
    actionText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '600',
    },
    bottomInfo: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 80,
      padding: 16,
      paddingBottom: 50,
    },
    userInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    avatar: {
      width: 32,
      height: 32,
      borderRadius: 16,
      marginRight: 8,
      borderWidth: 2,
      borderColor: '#fff',
    },
    username: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '600',
    },
    caption: {
      color: '#fff',
      fontSize: 14,
      marginBottom: 8,
      lineHeight: 18,
    },
    verificationContainer: {
      marginTop: 4,
    },
  });

const ReelItem = ({ reel, index, isActive, theme }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(reel.likes);
  const [verificationStatus, setVerificationStatus] = useState(reel.verification);
  const heartScale = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);

    Animated.sequence([
      Animated.spring(heartScale, {
        toValue: 1.5,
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
      const randomStatus = Math.random() < 0.5 ? 'fake' : 'true';
      setVerificationStatus(randomStatus);
    } else {
      setVerificationStatus('unverified');
    }
  };

  const formatCount = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const styles = getReelItemStyles(theme);

  return (
    <Animated.View style={[styles.reelContainer, { opacity: fadeAnim }]}>
      <Image source={{ uri: reel.video }} style={styles.video} />

      {/* Overlay gradient */}
      <View style={styles.overlay} />

      {/* Right side actions */}
      <View style={styles.rightActions}>
        <View style={styles.actionItem}>
          <TouchableOpacity onPress={handleLike} style={styles.actionButton}>
            <Animated.View style={{ transform: [{ scale: heartScale }] }}>
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={32}
                color={isLiked ? theme.colors.heart : '#fff'}
              />
            </Animated.View>
          </TouchableOpacity>
          <Text style={styles.actionText}>{formatCount(likes)}</Text>
        </View>

        <View style={styles.actionItem}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="chatbubble-outline" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.actionText}>{formatCount(reel.comments)}</Text>
        </View>

        <View style={styles.actionItem}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="paper-plane-outline" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.actionItem}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="bookmark-outline" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom info */}
      <View style={styles.bottomInfo}>
        <View style={styles.userInfo}>
          <Image source={{ uri: reel.user.avatar }} style={styles.avatar} />
          <Text style={styles.username}>{reel.user.username}</Text>
        </View>
        <Text style={styles.caption}>{reel.caption}</Text>
        <View style={styles.verificationContainer}>
          <VerificationButton
            status={verificationStatus}
            onPress={handleVerificationToggle}
          />
        </View>
      </View>
    </Animated.View>
  );
};

const getReelsStyles = (theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      position: 'absolute',
      top: 50,
      left: 0,
      right: 0,
      paddingHorizontal: 16,
      paddingVertical: 12,
      zIndex: 10,
      backgroundColor: 'transparent',
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.colors.text,
    },
  });

const Reels = () => {
  const theme = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const styles = getReelsStyles(theme);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reels</Text>
      </View>
      <FlatList
        ref={flatListRef}
        data={reels}
        renderItem={({ item, index }) => (
          <ReelItem reel={item} index={index} isActive={index === currentIndex} theme={theme} />
        )}
        keyExtractor={(item) => item.id.toString()}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        snapToInterval={height - 100}
        snapToAlignment="start"
        decelerationRate="fast"
      />
    </View>
  );
};

export default Reels;

