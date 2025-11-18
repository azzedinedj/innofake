import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { users, posts } from '../data';

const Comments = ({ postId, onClose }) => {
  const [comment, setComment] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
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

  const selectedPost = posts.find((p) => p.id === (postId || 1));
  
  const comments = [
    {
      id: 1,
      user: users[1],
      text: 'Amazing post! Keep it up! 🔥',
      time: '2h',
      likes: 12,
      liked: false,
    },
    {
      id: 2,
      user: users[2],
      text: 'This is incredible!',
      time: '5h',
      likes: 8,
      liked: true,
    },
    {
      id: 3,
      user: users[3],
      text: 'Great work! 👏',
      time: '1d',
      likes: 5,
      liked: false,
    },
    {
      id: 4,
      user: users[4],
      text: 'Love this!',
      time: '1d',
      likes: 3,
      liked: false,
    },
    {
      id: 5,
      user: users[5],
      text: 'So inspiring! 💪',
      time: '2d',
      likes: 15,
      liked: true,
    },
  ];

  const renderComment = ({ item, index }) => (
    <Animated.View
      style={[
        styles.commentItem,
        {
          opacity: fadeAnim,
          transform: [
            {
              translateY: slideAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0],
              }),
            },
          ],
        },
      ]}
    >
      <Image source={{ uri: item.user.avatar }} style={styles.commentAvatar} />
      <View style={styles.commentContent}>
        <View style={styles.commentBubble}>
          <Text style={styles.commentUsername}>{item.user.username}</Text>
          <Text style={styles.commentText}>{item.text}</Text>
        </View>
        <View style={styles.commentActions}>
          <Text style={styles.commentTime}>{item.time}</Text>
          <TouchableOpacity style={styles.commentActionButton}>
            <Text style={styles.commentActionText}>Like</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.commentActionButton}>
            <Text style={styles.commentActionText}>Reply</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity>
        <Ionicons
          name={item.liked ? 'heart' : 'heart-outline'}
          size={16}
          color={item.liked ? '#e1306c' : '#999'}
        />
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Comments</Text>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close" size={26} color="#000" />
        </TouchableOpacity>
      </View>

      {selectedPost && (
        <View style={styles.postHeader}>
          <Image source={{ uri: selectedPost.user.avatar }} style={styles.postAvatar} />
          <View style={styles.postInfo}>
            <Text style={styles.postUsername}>{selectedPost.user.username}</Text>
            <Text style={styles.postCaption} numberOfLines={2}>
              {selectedPost.caption}
            </Text>
          </View>
          <Image source={{ uri: selectedPost.image }} style={styles.postImage} />
        </View>
      )}

      <FlatList
        data={comments}
        renderItem={renderComment}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.inputContainer}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=1' }}
          style={styles.inputAvatar}
        />
        <TextInput
          style={styles.input}
          placeholder="Add a comment..."
          placeholderTextColor="#999"
          value={comment}
          onChangeText={setComment}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendButton, !comment.trim() && styles.sendButtonDisabled]}
          disabled={!comment.trim()}
        >
          <Text
            style={[
              styles.sendButtonText,
              !comment.trim() && styles.sendButtonTextDisabled,
            ]}
          >
            Post
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  postHeader: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#dbdbdb',
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  postInfo: {
    flex: 1,
  },
  postUsername: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  postCaption: {
    fontSize: 13,
    color: '#666',
  },
  postImage: {
    width: 50,
    height: 50,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
  },
  listContent: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  commentItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  commentContent: {
    flex: 1,
  },
  commentBubble: {
    backgroundColor: '#f5f5f5',
    borderRadius: 18,
    padding: 12,
    marginBottom: 4,
  },
  commentUsername: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  commentText: {
    fontSize: 14,
    color: '#000',
    lineHeight: 18,
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 4,
  },
  commentTime: {
    fontSize: 12,
    color: '#999',
    marginRight: 16,
  },
  commentActionButton: {
    marginRight: 16,
  },
  commentActionText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 0.5,
    borderTopColor: '#dbdbdb',
    backgroundColor: '#fff',
  },
  inputAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    maxHeight: 100,
    fontSize: 14,
    color: '#000',
    paddingVertical: 8,
  },
  sendButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonText: {
    color: '#6366f1',
    fontWeight: '700',
    fontSize: 14,
  },
  sendButtonTextDisabled: {
    color: '#999',
  },
});

export default Comments;

