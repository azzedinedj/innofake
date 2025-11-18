import React, { useState } from 'react';
import {
  StyleSheet,
  SafeAreaView,
  StatusBar,
  View,
} from 'react-native';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Login from './pages/Login';
import Home from './pages/Home';
import Search from './pages/Search';
import Messages from './pages/Messages';
import Likes from './pages/Likes';
import Comments from './pages/Comments';
import Reels from './pages/Reels';
import BottomNav from './components/BottomNav';

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPostId, setSelectedPostId] = useState(null);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handlePageChange = (page) => {
    if (page === 'comments') {
      setSelectedPostId(1); // Default to first post
    }
    setCurrentPage(page);
  };

  const handleCommentPress = (postId) => {
    setSelectedPostId(postId);
    setCurrentPage('comments');
  };

  const handleBackFromComments = () => {
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onCommentPress={handleCommentPress} />;
      case 'search':
        return <Search />;
      case 'reels':
        return <Reels />;
      case 'messages':
        return <Messages />;
      case 'likes':
        return <Likes />;
      case 'comments':
        return <Comments postId={selectedPostId} onClose={handleBackFromComments} />;
      default:
        return <Home onCommentPress={handleCommentPress} />;
    }
  };

  const theme = useTheme();

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <StatusBar barStyle={theme.isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.colors.background} />
        <Login onLogin={handleLogin} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.colors.background} />
      <View style={styles.content}>
        {renderPage()}
      </View>
      {currentPage !== 'comments' && (
        <BottomNav currentPage={currentPage} onPageChange={handlePageChange} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

