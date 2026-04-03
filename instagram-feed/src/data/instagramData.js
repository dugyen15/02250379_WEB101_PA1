export const storiesData = [
  { id: 1, username: "your_story", avatar: "https://randomuser.me/api/portraits/women/1.jpg", isViewed: false, hasStory: true },
  { id: 2, username: "emily_watson", avatar: "https://randomuser.me/api/portraits/women/2.jpg", isViewed: false, hasStory: true },
  { id: 3, username: "mike_jordan", avatar: "https://randomuser.me/api/portraits/men/3.jpg", isViewed: false, hasStory: true },
  { id: 4, username: "sarah_parker", avatar: "https://randomuser.me/api/portraits/women/4.jpg", isViewed: true, hasStory: true },
  { id: 5, username: "alex_chen", avatar: "https://randomuser.me/api/portraits/men/5.jpg", isViewed: false, hasStory: true },
  { id: 6, username: "lisa_kim", avatar: "https://randomuser.me/api/portraits/women/6.jpg", isViewed: false, hasStory: true },
  { id: 7, username: "david_wilson", avatar: "https://randomuser.me/api/portraits/men/7.jpg", isViewed: true, hasStory: true },
  { id: 8, username: "nina_white", avatar: "https://randomuser.me/api/portraits/women/8.jpg", isViewed: false, hasStory: true }
];

export const postsData = [
  {
    id: 1,
    username: "emily_watson",
    userAvatar: "https://randomuser.me/api/portraits/women/2.jpg",
    location: "Paris, France",
    postImage: "https://picsum.photos/id/104/800/800",
    caption: "Beautiful sunset over the Eiffel Tower! 🗼✨ #Paris #Travel",
    likes: 12453,
    timestamp: "2 hours ago",
    comments: [
      { id: 1, username: "travel_lover", text: "Amazing view! 😍", likes: 45 },
      { id: 2, username: "paris_fan", text: "I was there last week!", likes: 12 }
    ],
    isLiked: false,
    isSaved: false
  },
  {
    id: 2,
    username: "mike_jordan",
    userAvatar: "https://randomuser.me/api/portraits/men/3.jpg",
    location: "Beach Club",
    postImage: "https://picsum.photos/id/15/800/800",
    caption: "Weekend vibes ☀️🌊",
    likes: 8921,
    timestamp: "5 hours ago",
    comments: [
      { id: 1, username: "beach_bum", text: "So jealous!", likes: 23 }
    ],
    isLiked: true,
    isSaved: false
  },
  {
    id: 3,
    username: "sarah_parker",
    userAvatar: "https://randomuser.me/api/portraits/women/4.jpg",
    location: "Coffee Shop",
    postImage: "https://picsum.photos/id/20/800/800",
    caption: "Morning coffee ☕️ Starting the day right!",
    likes: 3421,
    timestamp: "8 hours ago",
    comments: [],
    isLiked: false,
    isSaved: true
  }
];

export const notificationsData = [
  { id: 1, username: "alex_chen", action: "liked your photo", time: "5m", avatar: "https://randomuser.me/api/portraits/men/5.jpg" },
  { id: 2, username: "lisa_kim", action: "started following you", time: "1h", avatar: "https://randomuser.me/api/portraits/women/6.jpg" },
  { id: 3, username: "david_wilson", action: "commented: 'Awesome!'", time: "3h", avatar: "https://randomuser.me/api/portraits/men/7.jpg" }
];