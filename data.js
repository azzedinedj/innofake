// Users data
export const users = [
  {
    id: 1,
    username: "joshua_1",
    avatar: "https://i.pravatar.cc/150?img=12",
    location: "Tokyo, Japan"
  },
  {
    id: 2,
    username: "tesla_official",
    avatar: "https://i.pravatar.cc/150?img=33",
    location: "California, USA"
  },
  {
    id: 3,
    username: "paris_vibes",
    avatar: "https://i.pravatar.cc/150?img=47",
    location: "Paris, France"
  },
  {
    id: 4,
    username: "dubai_luxury",
    avatar: "https://i.pravatar.cc/150?img=58",
    location: "Dubai, UAE"
  },
  {
    id: 5,
    username: "tech_guru",
    avatar: "https://i.pravatar.cc/150?img=68",
    location: "San Francisco, USA"
  },
  {
    id: 6,
    username: "fashion_icon",
    avatar: "https://i.pravatar.cc/150?img=20",
    location: "Milan, Italy"
  },
  {
    id: 7,
    username: "sports_fan",
    avatar: "https://i.pravatar.cc/150?img=51",
    location: "Madrid, Spain"
  },
  {
    id: 8,
    username: "foodie_life",
    avatar: "https://i.pravatar.cc/150?img=29",
    location: "Bangkok, Thailand"
  }
];

// Posts data
export const posts = [
  {
    id: 1,
    user: users[0],
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800",
    caption: "The game in Japan was amazing! 🏆",
    likes: 44686,
    timestamp: "2 hours ago",
    verification: "unverified"
  },
  {
    id: 2,
    user: users[1],
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800",
    caption: "Introducing our latest innovation. The future is here! 🚗⚡",
    likes: 125430,
    timestamp: "5 hours ago",
    verification: "unverified"
  },
  {
    id: 3,
    user: users[2],
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    caption: "Morning stroll in the City of Light ✨ #Paris",
    likes: 89234,
    timestamp: "8 hours ago",
    verification: "unverified"
  },
  {
    id: 4,
    user: users[3],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    caption: "Skyline views from the Burj Khalifa 🏙️",
    likes: 234567,
    timestamp: "12 hours ago",
    verification: "unverified"
  },
  {
    id: 5,
    user: users[4],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
    caption: "New gadget launch coming soon! Stay tuned 📱",
    likes: 98765,
    timestamp: "1 day ago",
    verification: "unverified"
  },
  {
    id: 6,
    user: users[5],
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",
    caption: "Fashion Week highlights 💃✨",
    likes: 156789,
    timestamp: "1 day ago",
    verification: "unverified"
  },
  {
    id: 7,
    user: users[6],
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800",
    caption: "Match day! Incredible atmosphere ⚽🔥",
    likes: 289456,
    timestamp: "2 days ago",
    verification: "unverified"
  },
  {
    id: 8,
    user: users[7],
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
    caption: "Best street food in Bangkok! 🌶️🍜",
    likes: 112345,
    timestamp: "2 days ago",
    verification: "unverified"
  },
  {
    id: 9,
    user: users[0],
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800",
    caption: "Cherry blossoms season is here! 🌸",
    likes: 178923,
    timestamp: "3 days ago",
    verification: "unverified"
  },
  {
    id: 10,
    user: users[4],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
    caption: "Working on something revolutionary. Can't wait to share! 🚀",
    likes: 245678,
    timestamp: "3 days ago",
    verification: "unverified"
  }
];

// Reels data
export const reels = [
  {
    id: 1,
    user: users[0],
    video: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800",
    caption: "The game in Japan was amazing! 🏆",
    likes: 125430,
    comments: 2341,
    timestamp: "2 hours ago",
    verification: "unverified"
  },
  {
    id: 2,
    user: users[1],
    video: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800",
    caption: "Check out this new tech! 🚗⚡",
    likes: 456789,
    comments: 8923,
    timestamp: "5 hours ago",
    verification: "unverified"
  },
  {
    id: 3,
    user: users[2],
    video: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    caption: "Morning vibes in Paris ✨",
    likes: 234567,
    comments: 3456,
    timestamp: "8 hours ago",
    verification: "unverified"
  },
  {
    id: 4,
    user: users[3],
    video: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    caption: "Dubai skyline is incredible 🏙️",
    likes: 678901,
    comments: 5678,
    timestamp: "12 hours ago",
    verification: "unverified"
  },
  {
    id: 5,
    user: users[4],
    video: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
    caption: "Tech innovation never stops 📱",
    likes: 345678,
    comments: 2345,
    timestamp: "1 day ago",
    verification: "unverified"
  },
  {
    id: 6,
    user: users[5],
    video: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",
    caption: "Fashion show highlights 💃✨",
    likes: 567890,
    comments: 6789,
    timestamp: "1 day ago",
    verification: "unverified"
  },
  {
    id: 7,
    user: users[6],
    video: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800",
    caption: "Match highlights! ⚽🔥",
    likes: 789012,
    comments: 8901,
    timestamp: "2 days ago",
    verification: "unverified"
  },
  {
    id: 8,
    user: users[7],
    video: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
    caption: "Street food tour in Bangkok! 🌶️🍜",
    likes: 432109,
    comments: 5432,
    timestamp: "2 days ago",
    verification: "unverified"
  }
];

