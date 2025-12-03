import { create } from "zustand";
import { persist, createJSONStorage, StateStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

export interface User {
  id: string;
  nickname: string;
  email: string;
  bio: string;
  avatar: number;
  xp: number;
  level: number;
  status: "online" | "offline" | "busy" | "invisible";
  isVerified: boolean;
  friends: string[];
  communities: string[];
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorNickname: string;
  authorAvatar: number;
  authorVerified: boolean;
  communityId?: string;
  communityName?: string;
  content: string;
  image?: string;
  hashtags: string[];
  likes: number;
  isLiked: boolean;
  commentCount: number;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorNickname: string;
  authorAvatar: number;
  content: string;
  likes: number;
  isLiked: boolean;
  parentId?: string;
  replies: Comment[];
  createdAt: string;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  category: string;
  coverImage: string;
  memberCount: number;
  ownerId: string;
  isJoined: boolean;
  createdAt: string;
}

export interface Chat {
  id: string;
  type: "private" | "group";
  name: string;
  participants: string[];
  participantAvatars: number[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isTyping: boolean;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  senderNickname: string;
  senderAvatar: number;
  content: string;
  type: "text" | "image" | "voice";
  createdAt: string;
  isRead: boolean;
}

export interface Notification {
  id: string;
  type: "like" | "comment" | "follow" | "mention" | "friend_request";
  fromUserId: string;
  fromUserNickname: string;
  fromUserAvatar: number;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface FriendRequest {
  id: string;
  fromUserId: string;
  fromUserNickname: string;
  fromUserAvatar: number;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

interface AppState {
  isAuthenticated: boolean;
  currentUser: User | null;
  posts: Post[];
  communities: Community[];
  chats: Chat[];
  messages: Record<string, Message[]>;
  notifications: Notification[];
  friendRequests: FriendRequest[];
  users: User[];
  theme: "light" | "dark" | "system";
  hasInitialized: boolean;
  
  setAuthenticated: (isAuthenticated: boolean) => void;
  setCurrentUser: (user: User | null) => void;
  updateCurrentUser: (updates: Partial<User>) => void;
  addPost: (post: Post) => void;
  likePost: (postId: string) => void;
  joinCommunity: (communityId: string) => void;
  leaveCommunity: (communityId: string) => void;
  sendMessage: (chatId: string, message: Message) => void;
  markChatAsRead: (chatId: string) => void;
  markNotificationAsRead: (notificationId: string) => void;
  acceptFriendRequest: (requestId: string) => void;
  rejectFriendRequest: (requestId: string) => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
  logout: () => void;
  initializeWithMockData: () => void;
}

const createMockData = () => {
  const now = Date.now();
  
  const MOCK_USERS: User[] = [
    {
      id: "1",
      nickname: "AkiraX",
      email: "akira@example.com",
      bio: "Anime enthusiast & digital artist",
      avatar: 1,
      xp: 2450,
      level: 12,
      status: "online",
      isVerified: true,
      friends: ["2", "3"],
      communities: ["1", "2"],
      createdAt: "2024-01-15T00:00:00.000Z",
    },
    {
      id: "2",
      nickname: "SakuraMoon",
      email: "sakura@example.com",
      bio: "Gamer girl exploring new worlds",
      avatar: 2,
      xp: 1800,
      level: 9,
      status: "online",
      isVerified: false,
      friends: ["1"],
      communities: ["1"],
      createdAt: "2024-02-20T00:00:00.000Z",
    },
    {
      id: "3",
      nickname: "PixelMaster",
      email: "pixel@example.com",
      bio: "Game developer & pixel artist",
      avatar: 3,
      xp: 3200,
      level: 15,
      status: "busy",
      isVerified: true,
      friends: ["1"],
      communities: ["2", "3"],
      createdAt: "2024-01-05T00:00:00.000Z",
    },
    {
      id: "4",
      nickname: "MelodyDream",
      email: "melody@example.com",
      bio: "Music producer & J-pop fan",
      avatar: 6,
      xp: 950,
      level: 5,
      status: "offline",
      isVerified: false,
      friends: [],
      communities: ["4"],
      createdAt: "2024-03-10T00:00:00.000Z",
    },
  ];

  const MOCK_POSTS: Post[] = [
    {
      id: "1",
      authorId: "2",
      authorNickname: "SakuraMoon",
      authorAvatar: 2,
      authorVerified: false,
      communityId: "1",
      communityName: "Anime Fans",
      content: "Just finished watching the new season! The animation quality is absolutely stunning. Who else is excited for the finale? #anime #newseason",
      hashtags: ["anime", "newseason"],
      likes: 42,
      isLiked: false,
      commentCount: 8,
      createdAt: new Date(now - 1000 * 60 * 30).toISOString(),
    },
    {
      id: "2",
      authorId: "3",
      authorNickname: "PixelMaster",
      authorAvatar: 3,
      authorVerified: true,
      communityId: "2",
      communityName: "Game Dev",
      content: "Working on a new indie game project. Here's a sneak peek at the character design! What do you think? #gamedev #indiegame #pixelart",
      hashtags: ["gamedev", "indiegame", "pixelart"],
      likes: 128,
      isLiked: true,
      commentCount: 24,
      createdAt: new Date(now - 1000 * 60 * 60 * 2).toISOString(),
    },
    {
      id: "3",
      authorId: "4",
      authorNickname: "MelodyDream",
      authorAvatar: 6,
      authorVerified: false,
      communityId: "4",
      communityName: "Music Corner",
      content: "Just dropped a new track! Been working on this for weeks. Let me know your thoughts in the comments #music #newrelease #jpop",
      hashtags: ["music", "newrelease", "jpop"],
      likes: 67,
      isLiked: false,
      commentCount: 15,
      createdAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
    },
    {
      id: "4",
      authorId: "1",
      authorNickname: "AkiraX",
      authorAvatar: 1,
      authorVerified: true,
      content: "Digital art commission completed! Love how the colors turned out. Open for more commissions! #art #digitalart #commission",
      hashtags: ["art", "digitalart", "commission"],
      likes: 234,
      isLiked: false,
      commentCount: 45,
      createdAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
    },
  ];

  const MOCK_COMMUNITIES: Community[] = [
    {
      id: "1",
      name: "Anime Fans",
      description: "A community for anime lovers to discuss their favorite shows, share fan art, and connect with fellow enthusiasts.",
      category: "Anime",
      coverImage: "anime",
      memberCount: 15420,
      ownerId: "1",
      isJoined: true,
      createdAt: "2024-01-01T00:00:00.000Z",
    },
    {
      id: "2",
      name: "Game Dev Hub",
      description: "Connect with game developers, share your projects, get feedback, and learn new skills.",
      category: "Gaming",
      coverImage: "gaming",
      memberCount: 8350,
      ownerId: "3",
      isJoined: true,
      createdAt: "2024-01-10T00:00:00.000Z",
    },
    {
      id: "3",
      name: "Digital Artists",
      description: "Showcase your digital artwork, learn techniques, and collaborate with other artists.",
      category: "Art",
      coverImage: "art",
      memberCount: 12100,
      ownerId: "1",
      isJoined: false,
      createdAt: "2024-02-01T00:00:00.000Z",
    },
    {
      id: "4",
      name: "Music Corner",
      description: "Share your music, discover new artists, and discuss your favorite genres.",
      category: "Music",
      coverImage: "music",
      memberCount: 6780,
      ownerId: "4",
      isJoined: false,
      createdAt: "2024-02-15T00:00:00.000Z",
    },
    {
      id: "5",
      name: "Cosplay Central",
      description: "Show off your cosplays, get tips, and connect with fellow cosplayers.",
      category: "Cosplay",
      coverImage: "cosplay",
      memberCount: 9200,
      ownerId: "2",
      isJoined: false,
      createdAt: "2024-03-01T00:00:00.000Z",
    },
  ];

  const MOCK_CHATS: Chat[] = [
    {
      id: "1",
      type: "private",
      name: "SakuraMoon",
      participants: ["1", "2"],
      participantAvatars: [1, 2],
      lastMessage: "Hey! Did you see the new episode?",
      lastMessageTime: new Date(now - 1000 * 60 * 5).toISOString(),
      unreadCount: 2,
      isTyping: false,
    },
    {
      id: "2",
      type: "private",
      name: "PixelMaster",
      participants: ["1", "3"],
      participantAvatars: [1, 3],
      lastMessage: "Thanks for the feedback on my design!",
      lastMessageTime: new Date(now - 1000 * 60 * 60).toISOString(),
      unreadCount: 0,
      isTyping: true,
    },
    {
      id: "3",
      type: "group",
      name: "Anime Squad",
      participants: ["1", "2", "3", "4"],
      participantAvatars: [1, 2, 3, 4],
      lastMessage: "Movie night this weekend?",
      lastMessageTime: new Date(now - 1000 * 60 * 60 * 3).toISOString(),
      unreadCount: 5,
      isTyping: false,
    },
  ];

  const MOCK_MESSAGES: Record<string, Message[]> = {
    "1": [
      {
        id: "m1",
        chatId: "1",
        senderId: "2",
        senderNickname: "SakuraMoon",
        senderAvatar: 2,
        content: "Hey! Did you see the new episode?",
        type: "text",
        createdAt: new Date(now - 1000 * 60 * 5).toISOString(),
        isRead: false,
      },
      {
        id: "m2",
        chatId: "1",
        senderId: "2",
        senderNickname: "SakuraMoon",
        senderAvatar: 2,
        content: "It was amazing!",
        type: "text",
        createdAt: new Date(now - 1000 * 60 * 4).toISOString(),
        isRead: false,
      },
    ],
    "2": [
      {
        id: "m3",
        chatId: "2",
        senderId: "1",
        senderNickname: "AkiraX",
        senderAvatar: 1,
        content: "Love the new pixel art style!",
        type: "text",
        createdAt: new Date(now - 1000 * 60 * 65).toISOString(),
        isRead: true,
      },
      {
        id: "m4",
        chatId: "2",
        senderId: "3",
        senderNickname: "PixelMaster",
        senderAvatar: 3,
        content: "Thanks for the feedback on my design!",
        type: "text",
        createdAt: new Date(now - 1000 * 60 * 60).toISOString(),
        isRead: true,
      },
    ],
  };

  const MOCK_NOTIFICATIONS: Notification[] = [
    {
      id: "n1",
      type: "like",
      fromUserId: "2",
      fromUserNickname: "SakuraMoon",
      fromUserAvatar: 2,
      message: "liked your post",
      isRead: false,
      createdAt: new Date(now - 1000 * 60 * 10).toISOString(),
    },
    {
      id: "n2",
      type: "comment",
      fromUserId: "3",
      fromUserNickname: "PixelMaster",
      fromUserAvatar: 3,
      message: "commented on your post",
      isRead: false,
      createdAt: new Date(now - 1000 * 60 * 30).toISOString(),
    },
    {
      id: "n3",
      type: "follow",
      fromUserId: "4",
      fromUserNickname: "MelodyDream",
      fromUserAvatar: 6,
      message: "started following you",
      isRead: true,
      createdAt: new Date(now - 1000 * 60 * 60 * 2).toISOString(),
    },
  ];

  const MOCK_FRIEND_REQUESTS: FriendRequest[] = [
    {
      id: "fr1",
      fromUserId: "4",
      fromUserNickname: "MelodyDream",
      fromUserAvatar: 6,
      status: "pending",
      createdAt: new Date(now - 1000 * 60 * 60).toISOString(),
    },
  ];

  return {
    users: MOCK_USERS,
    posts: MOCK_POSTS,
    communities: MOCK_COMMUNITIES,
    chats: MOCK_CHATS,
    messages: MOCK_MESSAGES,
    notifications: MOCK_NOTIFICATIONS,
    friendRequests: MOCK_FRIEND_REQUESTS,
  };
};

const webStorage: StateStorage = {
  getItem: (name: string): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(name);
  },
  setItem: (name: string, value: string): void => {
    if (typeof window !== "undefined") {
      localStorage.setItem(name, value);
    }
  },
  removeItem: (name: string): void => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(name);
    }
  },
};

const nativeStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    return await AsyncStorage.getItem(name);
  },
  setItem: async (name: string, value: string): Promise<void> => {
    await AsyncStorage.setItem(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    await AsyncStorage.removeItem(name);
  },
};

const storage = Platform.OS === "web" ? webStorage : nativeStorage;

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      currentUser: null,
      posts: [],
      communities: [],
      chats: [],
      messages: {},
      notifications: [],
      friendRequests: [],
      users: [],
      theme: "system",
      hasInitialized: false,

      initializeWithMockData: () => {
        const state = get();
        if (!state.hasInitialized) {
          const mockData = createMockData();
          set({
            ...mockData,
            hasInitialized: true,
          });
        }
      },

      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      
      setCurrentUser: (user) => set({ currentUser: user, isAuthenticated: !!user }),
      
      updateCurrentUser: (updates) =>
        set((state) => ({
          currentUser: state.currentUser
            ? { ...state.currentUser, ...updates }
            : null,
        })),

      addPost: (post) =>
        set((state) => ({
          posts: [post, ...state.posts],
          currentUser: state.currentUser
            ? { ...state.currentUser, xp: state.currentUser.xp + 10 }
            : null,
        })),

      likePost: (postId) =>
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  isLiked: !post.isLiked,
                  likes: post.isLiked ? post.likes - 1 : post.likes + 1,
                }
              : post
          ),
        })),

      joinCommunity: (communityId) =>
        set((state) => ({
          communities: state.communities.map((community) =>
            community.id === communityId
              ? { ...community, isJoined: true, memberCount: community.memberCount + 1 }
              : community
          ),
          currentUser: state.currentUser
            ? {
                ...state.currentUser,
                communities: [...state.currentUser.communities, communityId],
              }
            : null,
        })),

      leaveCommunity: (communityId) =>
        set((state) => ({
          communities: state.communities.map((community) =>
            community.id === communityId
              ? { ...community, isJoined: false, memberCount: community.memberCount - 1 }
              : community
          ),
          currentUser: state.currentUser
            ? {
                ...state.currentUser,
                communities: state.currentUser.communities.filter(
                  (id) => id !== communityId
                ),
              }
            : null,
        })),

      sendMessage: (chatId, message) =>
        set((state) => ({
          messages: {
            ...state.messages,
            [chatId]: [...(state.messages[chatId] || []), message],
          },
          chats: state.chats.map((chat) =>
            chat.id === chatId
              ? {
                  ...chat,
                  lastMessage: message.content,
                  lastMessageTime: message.createdAt,
                }
              : chat
          ),
        })),

      markChatAsRead: (chatId) =>
        set((state) => ({
          chats: state.chats.map((chat) =>
            chat.id === chatId ? { ...chat, unreadCount: 0 } : chat
          ),
          messages: {
            ...state.messages,
            [chatId]: (state.messages[chatId] || []).map((msg) => ({
              ...msg,
              isRead: true,
            })),
          },
        })),

      markNotificationAsRead: (notificationId) =>
        set((state) => ({
          notifications: state.notifications.map((notif) =>
            notif.id === notificationId ? { ...notif, isRead: true } : notif
          ),
        })),

      acceptFriendRequest: (requestId) =>
        set((state) => {
          const request = state.friendRequests.find((r) => r.id === requestId);
          if (!request) return state;

          return {
            friendRequests: state.friendRequests.map((r) =>
              r.id === requestId ? { ...r, status: "accepted" as const } : r
            ),
            currentUser: state.currentUser
              ? {
                  ...state.currentUser,
                  friends: [...state.currentUser.friends, request.fromUserId],
                }
              : null,
          };
        }),

      rejectFriendRequest: (requestId) =>
        set((state) => ({
          friendRequests: state.friendRequests.map((r) =>
            r.id === requestId ? { ...r, status: "rejected" as const } : r
          ),
        })),

      setTheme: (theme) => set({ theme }),

      logout: () =>
        set({
          isAuthenticated: false,
          currentUser: null,
        }),
    }),
    {
      name: "aminoplus-storage",
      storage: createJSONStorage(() => storage),
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        currentUser: state.currentUser,
        posts: state.posts,
        communities: state.communities,
        chats: state.chats,
        messages: state.messages,
        notifications: state.notifications,
        friendRequests: state.friendRequests,
        users: state.users,
        theme: state.theme,
        hasInitialized: state.hasInitialized,
      }),
    }
  )
);
