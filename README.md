# Innofake - Social Media Feed with Verification Toggle

A React Native mobile app featuring an Instagram-like social media feed with verification toggle functionality and multiple pages.

## Features

- 📱 Instagram-like UI design with smooth animations
- ✅ Verification toggle system with loading animation (randomly selects True or Fake)
- 🔄 Smooth state transitions with visual indicators
- 💝 Like/unlike functionality
- 📸 10 diverse posts with various content types
- 👥 8 different user profiles
- 🎨 Modern, clean mobile-responsive design
- 🔐 Login page (UI only, no backend)
- 💬 Messages page
- 🔍 Search page
- ❤️ Likes/Activity page
- 💬 Comments page

## Pages

1. **Login** - Beautiful login UI (no backend required)
2. **Home** - Main feed with posts and stories
3. **Search** - Search for users and posts
4. **Messages** - Chat conversations list
5. **Likes** - Activity feed showing likes and follows
6. **Comments** - View and post comments on posts

## Verification System

- **Unverified** (Gray): Default state - "Verify 🔍"
- **Loading** (Blue): Shows spinner while verifying (1.5-3 seconds)
- **Fake** (Red): Red button with "FAKE ❌"
- **True** (Green): Green button with "TRUE ✅"

Tap the verification button on any post. It will show a loading spinner for 1.5-3 seconds, then randomly select either "TRUE" or "FAKE". Tap again to return to unverified state.

## Getting Started

### Prerequisites

- Node.js installed
- Expo CLI installed globally: `npm install -g expo-cli`
- Expo Go app on your mobile device (iOS/Android)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

4. **Login**: Enter any username and password to login (UI only, no validation)

## Project Structure

```
innofake/
├── App.js                    # Main app with navigation
├── data.js                    # Fake users and posts data
├── pages/
│   ├── Login.js              # Login page
│   ├── Home.js               # Home feed page
│   ├── Search.js             # Search page
│   ├── Messages.js           # Messages page
│   ├── Likes.js              # Activity/Likes page
│   └── Comments.js           # Comments page
├── components/
│   ├── Header.js             # Top navigation bar
│   ├── StoriesBar.js         # Horizontal scrollable stories
│   ├── PostCard.js           # Individual post component
│   ├── VerificationButton.js # Toggle verification button with loading
│   └── BottomNav.js          # Bottom navigation bar
```

## Technologies Used

- React Native
- Expo
- React Hooks (useState, useEffect, useRef)
- React Native Animated API
- Expo Vector Icons
- Unsplash images for post content

## License

MIT
