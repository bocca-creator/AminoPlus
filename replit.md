# AminoPlus - Community Social Platform

## Overview

AminoPlus is a React Native mobile application inspired by Amino, designed as a community-focused social platform. The app enables users to create posts, join communities, chat with friends, and build their profile with XP progression. Built with Expo and React Native, it supports iOS, Android, and web platforms with a modern, anime-inspired aesthetic featuring vibrant gradients and smooth animations.

The application currently operates with mock data stored in Zustand state management with AsyncStorage persistence, providing a complete UI/UX demonstration of all core features.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React Native (v0.81.5) with Expo (v54.x)
- **UI Framework**: React 19.1.0 with functional components and hooks
- **Navigation**: React Navigation v7 with bottom tabs and native stack navigators
- **State Management**: Zustand v5 with persist middleware using AsyncStorage
- **Animations**: React Native Reanimated v4 for smooth, performant animations
- **Styling**: StyleSheet-based with centralized theme constants supporting light/dark modes

**Navigation Structure**:
- **Root Level**: Conditional rendering between AuthStack (unauthenticated) and MainTabNavigator (authenticated)
- **Tab Navigation**: 5-tab bottom navigator (Feed, Communities, Create Post, Chats, Profile)
- **Stack Navigators**: Each tab contains a native stack navigator for nested screens
- **Modal Presentation**: Screens like notifications, user profiles, and community details push onto existing stacks

**Component Architecture**:
- **Themed Components**: `ThemedView` and `ThemedText` automatically adapt to light/dark color schemes
- **Screen Wrappers**: `ScreenScrollView`, `ScreenFlatList`, and `ScreenKeyboardAwareScrollView` handle safe areas and keyboard behavior consistently
- **Reusable Cards**: `PostCard`, `CommunityCard`, `ChatItem` with spring animations on press
- **Design System**: Centralized constants for colors, spacing, typography, shadows, and border radius

**Visual Design**:
- Anime-inspired aesthetic with vibrant gradient overlays
- 8 preset avatar options for user profiles
- Category-based color schemes for communities (Anime, Gaming, Art, Music, Cosplay)
- Smooth spring animations using Reanimated's `withSpring` for interactive elements
- Blur effects on iOS tab bars using `expo-blur`
- Haptic feedback on interactions using `expo-haptics`

### Authentication & User Management

**Authentication Flow**:
1. Welcome screen with gradient background
2. Login with email/password OR Register new account
3. Avatar selection from 8 preset options
4. Nickname and bio setup
5. Main app access

**User System**:
- User profiles with nickname, email, bio, avatar, XP, level, verification status
- Friend system with friend requests (pending/accepted/rejected states)
- Online/offline/busy/invisible status indicators
- XP progression system (300 XP per level)
- Profile editing with avatar change capability

**Current Implementation**: Mock authentication - any email/password combination creates/logs in a user. Production implementation would require backend authentication service (Firebase Auth, Supabase, or custom JWT-based API).

### Data Models & State Management

**Zustand Store Architecture**:
- Single global store (`appStore`) with persistence via AsyncStorage
- Selective re-rendering using granular selectors
- Mock data initialization on first launch
- State includes: users, posts, comments, communities, chats, messages, notifications, friend requests

**Core Data Models**:
- **User**: id, nickname, email, bio, avatar (1-8), xp, level, status, isVerified, friends[], communities[], createdAt
- **Post**: id, authorId, content, image, hashtags[], likes, isLiked, commentCount, communityId (optional), createdAt
- **Comment**: id, postId, authorId, content, likes, isLiked, parentId (for nested replies), replies[], createdAt
- **Community**: id, name, description, category, memberCount, coverImage, isJoined, role (owner/moderator/member)
- **Chat**: id, participants[], lastMessage, unreadCount, isTyping, createdAt
- **Message**: id, chatId, senderId, content, isRead, createdAt
- **Notification**: id, type (like/comment/follow/mention/friend_request), userId, message, isRead, createdAt

**State Actions**:
- User: login, logout, update profile, friend management
- Posts: create, like, unlike, filter by community/hashtag
- Communities: join, leave, filter by category
- Chats: send message, mark as read, typing indicators
- Notifications: mark as read

### Key Architectural Decisions

**Why Zustand over Redux/Context**:
- Simpler API with less boilerplate
- Built-in persistence middleware
- Excellent TypeScript support
- Minimal re-renders with selector pattern
- No provider wrapping required

**Why Mock Data Approach**:
- Allows complete UI/UX development without backend dependency
- Easy transition to real API by replacing store actions with API calls
- Demonstrates all features for design validation
- Zustand persist provides data survival across app restarts

**Component Composition Pattern**:
- Screen components handle navigation and data fetching
- Presentational components (Cards, Items) receive props and callbacks
- Wrapper components (Screen*, Themed*) handle cross-cutting concerns
- Promotes reusability and separation of concerns

**Animation Strategy**:
- Reanimated for performance-critical animations (runs on UI thread)
- Spring physics for natural, organic feeling interactions
- Shared values with `useAnimatedStyle` for optimal performance
- Consistent animation configs across components

**Safe Area Handling**:
- Custom `useScreenInsets` hook calculates padding based on header, tab bar, and device insets
- Applied consistently via Screen wrapper components
- Handles keyboard avoidance on forms automatically

## External Dependencies

### Core Framework
- **Expo SDK 54**: Universal app development platform providing native module access
- **React Native 0.81.5**: Cross-platform mobile framework
- **React Navigation v7**: Navigation library with native stack and bottom tabs

### UI & Animation
- **React Native Reanimated v4**: High-performance animations on UI thread
- **React Native Gesture Handler v2.28**: Native gesture recognition
- **Expo Linear Gradient**: Gradient backgrounds and overlays
- **Expo Blur**: iOS-native blur effects for tab bars
- **Expo Image**: Optimized image component with caching
- **Expo Haptics**: Haptic feedback on user interactions

### Storage & State
- **Zustand v5**: Lightweight state management with middleware support
- **AsyncStorage v2.2**: Persistent key-value storage for state hydration

### Developer Experience
- **TypeScript**: Type safety across the codebase
- **Babel Module Resolver**: Path alias (@/) for clean imports
- **ESLint + Prettier**: Code formatting and linting with Expo config
- **Expo Router**: File-based routing (configured but using manual navigation)

### Platform-Specific
- **Expo Status Bar**: Status bar styling control
- **Expo System UI**: System UI configuration
- **Expo Web Browser**: In-app browser for OAuth/external links
- **React Native Safe Area Context**: Safe area inset management
- **React Native Keyboard Controller**: Advanced keyboard behavior control
- **React Native Screens**: Native screen optimization

### Icons & Assets
- **@expo/vector-icons (Feather)**: Comprehensive icon library
- **Expo Symbols**: SF Symbols access on iOS

### Future Backend Integration Points
The application is designed for easy backend integration:
- Replace Zustand actions with API calls (REST/GraphQL)
- Add authentication service (Firebase, Supabase, Auth0, or custom JWT)
- Implement real-time chat with WebSockets (Socket.io, Supabase Realtime)
- Add image/video upload to cloud storage (Cloudinary, AWS S3, Supabase Storage)
- Implement push notifications (Expo Notifications + FCM)
- Add database persistence (PostgreSQL, MongoDB via API layer)
- Consider adding Drizzle ORM if implementing custom backend

**Note**: While Drizzle is not currently used, it could be added later for type-safe database queries if a custom Node.js backend is implemented.