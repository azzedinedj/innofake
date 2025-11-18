import React, { useEffect, useRef, useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const VerificationButton = ({ status, onPress }) => {
  const [isLoading, setIsLoading] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotationAnim = useRef(new Animated.Value(0)).current;
  const spinAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isLoading) {
      // Scale animation when status changes (only if not loading)
      Animated.sequence([
        Animated.parallel([
          Animated.spring(scaleAnim, {
            toValue: 1.1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
          }),
          Animated.timing(rotationAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(rotationAnim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [status, isLoading]);

  useEffect(() => {
    if (isLoading) {
      // Spin animation for loading
      Animated.loop(
        Animated.timing(spinAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ).start();
    } else {
      spinAnim.setValue(0);
    }
  }, [isLoading]);

  const getButtonStyle = () => {
    if (isLoading) {
      return [styles.button, styles.loadingButton];
    }
    switch (status) {
      case 'fake':
        return [styles.button, styles.fakeButton];
      case 'true':
        return [styles.button, styles.trueButton];
      default:
        return [styles.button, styles.unverifiedButton];
    }
  };

  const getButtonText = () => {
    if (isLoading) {
      return 'Verifying...';
    }
    switch (status) {
      case 'fake':
        return 'FAKE ❌';
      case 'true':
        return 'TRUE ✅';
      default:
        return 'Verify 🔍';
    }
  };

  const getIcon = () => {
    if (isLoading) {
      return 'hourglass';
    }
    switch (status) {
      case 'fake':
        return 'close-circle';
      case 'true':
        return 'checkmark-circle';
      default:
        return 'search';
    }
  };

  const getIconColor = () => {
    if (isLoading) {
      return '#fff';
    }
    switch (status) {
      case 'fake':
        return '#fff';
      case 'true':
        return '#fff';
      default:
        return '#6b7280';
    }
  };

  const rotateInterpolate = rotationAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const spinInterpolate = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const handlePress = async () => {
    if (isLoading || status !== 'unverified') {
      // If already verified, just reset without loading
      if (status !== 'unverified') {
        onPress();
      }
      return;
    }

    // Show loading
    setIsLoading(true);

    // Simulate API call with delay (1.5-3 seconds)
    const delay = Math.random() * 1500 + 1500; // 1.5-3 seconds

    setTimeout(() => {
      setIsLoading(false);
      onPress();
    }, delay);
  };

  return (
    <Animated.View
      style={{
        transform: [
          { scale: scaleAnim },
          { rotate: isLoading ? spinInterpolate : rotateInterpolate },
        ],
      }}
    >
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.8}
        disabled={isLoading}
        style={getButtonStyle()}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color="#fff" style={{ marginRight: 6 }} />
        ) : (
          <Ionicons name={getIcon()} size={16} color={getIconColor()} style={{ marginRight: 4 }} />
        )}
        <Text style={styles.buttonText}>{getButtonText()}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 110,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  unverifiedButton: {
    backgroundColor: '#9ca3af',
  },
  fakeButton: {
    backgroundColor: '#ef4444',
  },
  trueButton: {
    backgroundColor: '#22c55e',
  },
  loadingButton: {
    backgroundColor: '#6366f1',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.5,
  },
});

export default VerificationButton;
