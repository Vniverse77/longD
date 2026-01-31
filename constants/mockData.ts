/**
 * Mock Data for Telegram-style Messaging App
 * Used for testing and development
 */

import { User, Chat, Message, Contact } from "@/types";

// Mock Users
export const mockUsers: User[] = [
  {
    id: "user-1",
    name: "John Doe",
    avatar: "https://i.pravatar.cc/150?img=1",
    phone: "+1 234 567 8900",
    username: "johndoe",
    bio: "Hey there! I'm using ChatFlow",
    isOnline: true,
    lastSeen: new Date(),
  },
  {
    id: "user-2",
    name: "Alice Smith",
    avatar: "https://i.pravatar.cc/150?img=5",
    phone: "+1 234 567 8901",
    username: "alicesmith",
    bio: "Living my best life ✨",
    isOnline: true,
    lastSeen: new Date(),
  },
  {
    id: "user-3",
    name: "Bob Johnson",
    avatar: "https://i.pravatar.cc/150?img=3",
    phone: "+1 234 567 8902",
    username: "bobjohnson",
    bio: "Software Developer | Coffee Lover",
    isOnline: false,
    lastSeen: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
  },
  {
    id: "user-4",
    name: "Emma Wilson",
    avatar: "https://i.pravatar.cc/150?img=9",
    phone: "+1 234 567 8903",
    username: "emmawilson",
    bio: "Travel | Photography | Food",
    isOnline: false,
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
  },
  {
    id: "user-5",
    name: "Michael Brown",
    avatar: "https://i.pravatar.cc/150?img=8",
    phone: "+1 234 567 8904",
    username: "michaelbrown",
    bio: "Music is life 🎵",
    isOnline: true,
    lastSeen: new Date(),
  },
  {
    id: "user-6",
    name: "Sarah Davis",
    avatar: "https://i.pravatar.cc/150?img=10",
    phone: "+1 234 567 8905",
    username: "sarahdavis",
    bio: "Designer | Artist",
    isOnline: false,
    lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
  },
  {
    id: "user-7",
    name: "David Lee",
    avatar: "https://i.pravatar.cc/150?img=12",
    phone: "+1 234 567 8906",
    username: "davidlee",
    bio: "Entrepreneur | Investor",
    isOnline: true,
    lastSeen: new Date(),
  },
  {
    id: "user-8",
    name: "Jennifer Taylor",
    avatar: "https://i.pravatar.cc/150?img=20",
    phone: "+1 234 567 8907",
    username: "jennifertaylor",
    bio: "Fitness enthusiast 💪",
    isOnline: false,
    lastSeen: new Date(Date.now() - 1000 * 60 * 5), // 5 mins ago
  },
];

// Current user (you)
export const currentUser: User = {
  id: "current-user",
  name: "You",
  avatar: "https://i.pravatar.cc/150?img=33",
  phone: "+1 234 567 8999",
  username: "myusername",
  bio: "Available",
  isOnline: true,
  lastSeen: new Date(),
};

// Mock Messages
export const mockMessages: Record<string, Message[]> = {
  "chat-1": [
    {
      id: "msg-1-1",
      chatId: "chat-1",
      senderId: "user-1",
      text: "Hey! How are you doing?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      status: "read",
    },
    {
      id: "msg-1-2",
      chatId: "chat-1",
      senderId: "current-user",
      text: "I'm good, thanks! What about you?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1.5), // 1.5 hours ago
      status: "read",
    },
    {
      id: "msg-1-3",
      chatId: "chat-1",
      senderId: "user-1",
      text: "Great! I was thinking about the project we discussed yesterday.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
      status: "read",
    },
    {
      id: "msg-1-4",
      chatId: "chat-1",
      senderId: "user-1",
      text: "Do you have time to meet tomorrow?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
      status: "read",
    },
    {
      id: "msg-1-5",
      chatId: "chat-1",
      senderId: "current-user",
      text: "Sure! What time works for you?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 10), // 10 mins ago
      status: "delivered",
    },
  ],
  "chat-2": [
    {
      id: "msg-2-1",
      chatId: "chat-2",
      senderId: "user-2",
      text: "Did you see the new movie?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      status: "read",
    },
    {
      id: "msg-2-2",
      chatId: "chat-2",
      senderId: "current-user",
      text: "Not yet! Is it good?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
      status: "read",
    },
    {
      id: "msg-2-3",
      chatId: "chat-2",
      senderId: "user-2",
      text: "It's amazing! You should definitely watch it 🎬",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
      status: "read",
    },
    {
      id: "msg-2-4",
      chatId: "chat-2",
      senderId: "current-user",
      text: "I'll check it out this weekend!",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: "read",
    },
    {
      id: "msg-2-5",
      chatId: "chat-2",
      senderId: "user-2",
      text: "Let me know what you think! 😊",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
      status: "read",
    },
  ],
  "chat-3": [
    {
      id: "msg-3-1",
      chatId: "chat-3",
      senderId: "user-3",
      text: "The code review is done",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      status: "read",
    },
    {
      id: "msg-3-2",
      chatId: "chat-3",
      senderId: "current-user",
      text: "Thanks! Any issues?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 23),
      status: "read",
    },
    {
      id: "msg-3-3",
      chatId: "chat-3",
      senderId: "user-3",
      text: "Just a few minor things. Check my comments.",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 22),
      status: "read",
    },
  ],
  "chat-4": [
    {
      id: "msg-4-1",
      chatId: "chat-4",
      senderId: "user-4",
      text: "Happy birthday! 🎂🎉",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
      status: "read",
    },
    {
      id: "msg-4-2",
      chatId: "chat-4",
      senderId: "current-user",
      text: "Thank you so much! ❤️",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 47),
      status: "read",
    },
  ],
  "chat-5": [
    {
      id: "msg-5-1",
      chatId: "chat-5",
      senderId: "user-5",
      text: "Check out this new song!",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      status: "read",
    },
    {
      id: "msg-5-2",
      chatId: "chat-5",
      senderId: "user-5",
      text: "🎵 You're gonna love it",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 14),
      status: "delivered",
    },
  ],
};

// Mock Chats
export const mockChats: Chat[] = [
  {
    id: "chat-1",
    type: "private",
    name: "John Doe",
    avatar: "https://i.pravatar.cc/150?img=1",
    participants: [mockUsers[0], currentUser],
    lastMessage: mockMessages["chat-1"][mockMessages["chat-1"].length - 1],
    unreadCount: 0,
    isPinned: true,
    isMuted: false,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30),
    updatedAt: new Date(Date.now() - 1000 * 60 * 10),
  },
  {
    id: "chat-2",
    type: "private",
    name: "Alice Smith",
    avatar: "https://i.pravatar.cc/150?img=5",
    participants: [mockUsers[1], currentUser],
    lastMessage: mockMessages["chat-2"][mockMessages["chat-2"].length - 1],
    unreadCount: 3,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15),
    updatedAt: new Date(Date.now() - 1000 * 60 * 45),
  },
  {
    id: "chat-3",
    type: "private",
    name: "Bob Johnson",
    avatar: "https://i.pravatar.cc/150?img=3",
    participants: [mockUsers[2], currentUser],
    lastMessage: mockMessages["chat-3"][mockMessages["chat-3"].length - 1],
    unreadCount: 0,
    isPinned: false,
    isMuted: true,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 22),
  },
  {
    id: "chat-4",
    type: "private",
    name: "Emma Wilson",
    avatar: "https://i.pravatar.cc/150?img=9",
    participants: [mockUsers[3], currentUser],
    lastMessage: mockMessages["chat-4"][mockMessages["chat-4"].length - 1],
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 90),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 47),
  },
  {
    id: "chat-5",
    type: "private",
    name: "Michael Brown",
    avatar: "https://i.pravatar.cc/150?img=8",
    participants: [mockUsers[4], currentUser],
    lastMessage: mockMessages["chat-5"][mockMessages["chat-5"].length - 1],
    unreadCount: 2,
    isPinned: true,
    isMuted: false,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
    updatedAt: new Date(Date.now() - 1000 * 60 * 14),
  },
  {
    id: "chat-6",
    type: "private",
    name: "Sarah Davis",
    avatar: "https://i.pravatar.cc/150?img=10",
    participants: [mockUsers[5], currentUser],
    lastMessage: {
      id: "msg-6-1",
      chatId: "chat-6",
      senderId: "current-user",
      text: "See you tomorrow!",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
      status: "read",
    },
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 120),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
  {
    id: "chat-7",
    type: "private",
    name: "David Lee",
    avatar: "https://i.pravatar.cc/150?img=12",
    participants: [mockUsers[6], currentUser],
    lastMessage: {
      id: "msg-7-1",
      chatId: "chat-7",
      senderId: "user-7",
      text: "Let's discuss the investment opportunity",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
      status: "delivered",
    },
    unreadCount: 1,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
  {
    id: "chat-8",
    type: "private",
    name: "Jennifer Taylor",
    avatar: "https://i.pravatar.cc/150?img=20",
    participants: [mockUsers[7], currentUser],
    lastMessage: {
      id: "msg-8-1",
      chatId: "chat-8",
      senderId: "user-8",
      text: "Gym session at 6pm?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      status: "delivered",
    },
    unreadCount: 1,
    isPinned: false,
    isMuted: false,
    isArchived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
    updatedAt: new Date(Date.now() - 1000 * 60 * 5),
  },
];

// Mock Contacts
export const mockContacts: Contact[] = mockUsers.map((user) => ({
  id: `contact-${user.id}`,
  user,
  isBlocked: false,
  isFavorite: user.id === "user-1" || user.id === "user-2",
}));

// Helper function to format time
export const formatTime = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } else if (days === 1) {
    return "Yesterday";
  } else if (days < 7) {
    return date.toLocaleDateString([], { weekday: "short" });
  } else {
    return date.toLocaleDateString([], { month: "short", day: "numeric" });
  }
};

// Helper function to format last seen
export const formatLastSeen = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 1) {
    return "just now";
  } else if (minutes < 60) {
    return `${minutes} min ago`;
  } else if (hours < 24) {
    return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  } else if (days === 1) {
    return "yesterday";
  } else if (days < 7) {
    return `${days} days ago`;
  } else {
    return date.toLocaleDateString([], { month: "short", day: "numeric" });
  }
};

// Get sorted chats (pinned first, then by last message time)
export const getSortedChats = (): Chat[] => {
  return [...mockChats].sort((a, b) => {
    // Pinned chats first
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;

    // Then by last message time
    return b.updatedAt.getTime() - a.updatedAt.getTime();
  });
};
