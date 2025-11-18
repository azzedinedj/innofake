import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { users } from '../data';

const Likes = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  // Generate fake likes data
  const likes = users.map((user, index) => ({
    id: index + 1,
    user: user,
    postPreview: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400',
    time: index === 0 ? 'Just now' : `${index + 1}h`,
    likedPost: index % 3 === 0,
  }));

  const renderItem = ({ item, index }) => (
    <Animated.View
      style={[
        styles.likeItem,
        {
          opacity: fadeAnim,
          transform: [
            {
              translateX: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-20, 0],
              }),
            },
          ],
        },
      ]}
    >
      <TouchableOpacity style={styles.likeRow} activeOpacity={0.7}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
          <View style={styles.iconContainer}>
            <Ionicons
              name={item.likedPost ? 'heart' : 'person'}
              size={16}
              color="#fff"
            />
          </View>
        </View>
        <View style={styles.likeContent}>
          <Text style={styles.likeText}>
            <Text style={styles.username}>{item.user.username}</Text>
            {item.likedPost ? ' liked your post' : ' started following you'}
          </Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
        {item.likedPost && (
          <Image source={{ uri: item.postPreview }} style={styles.postPreview} />
        )}
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Activity</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={26} color="#000" />
        </TouchableOpacity>
      </View>
      <FlatList
        data={likes}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingTop: 50,
    borderBottomWidth: 0.5,
    borderBottomColor: '#dbdbdb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
  },
  listContent: {
    paddingVertical: 8,
  },
  likeItem: {
    paddingHorizontal: 16,
  },
  likeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#f0f0f0',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
  },
  iconContainer: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#e1306c',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  likeContent: {
    flex: 1,
  },
  likeText: {
    fontSize: 14,
    color: '#000',
    marginBottom: 4,
  },
  username: {
    fontWeight: '600',
  },
  time: {
    fontSize: 12,
    color: '#999',
  },
  postPreview: {
    width: 44,
    height: 44,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
  },
});

export default Likes;

