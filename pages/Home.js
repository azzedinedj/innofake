import React from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
} from 'react-native';
import { posts, users } from '../data';
import Header from '../components/Header';
import StoriesBar from '../components/StoriesBar';
import PostCard from '../components/PostCard';
import { useTheme } from '../contexts/ThemeContext';

const Home = ({ onCommentPress }) => {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <>
      <Header />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <StoriesBar users={users} />
        {posts.map((post, index) => (
          <PostCard 
            key={post.id} 
            post={post} 
            index={index}
            onCommentPress={onCommentPress}
          />
        ))}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </>
  );
};

const getStyles = (theme) => StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: theme.colors.secondaryBackground,
  },
  scrollContent: {
    paddingBottom: 10,
  },
  bottomSpacer: {
    height: 20,
  },
});

export default Home;

