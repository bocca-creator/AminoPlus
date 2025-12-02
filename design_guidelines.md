# AminoPlus Design Guidelines

## Architecture Decisions

### Authentication
**Required**: Full authentication system
- **Primary methods**: Email/password + Google Sign-In
- **Onboarding flow**: Welcome → Login/Register → Avatar Selection → Nickname + Bio → Main App
- **Profile setup**: User selects from 8 preset avatars with vibrant, anime-inspired aesthetic
- **Account management**: 
  - Settings screen with Log Out (confirmation alert)
  - Delete Account nested under Settings > Account > Delete (double confirmation)
  - Privacy policy & terms of service links on auth screens

### Navigation
**Root Structure**: Tab Navigation (5 tabs)
- **Tab 1**: Feed (Home icon)
- **Tab 2**: Communities (Grid icon)
- **Tab 3**: Create Post (Plus icon) - Center position, elevated FAB
- **Tab 4**: Chats (Message Square icon)
- **Tab 5**: Profile (User icon)

**Modal Stacks**:
- Notifications (bell icon in Feed header)
- Search/Explore (magnifying glass)
- Community Detail (pushed from Communities)
- Chat Room (pushed from Chats)
- User Profile (pushed from various screens)
- Edit Profile (modal from My Profile)

## Screen Specifications

### Welcome/Auth Screens
**Welcome Screen**:
- Full-screen gradient background (purple to blue)
- App logo centered
- Tagline below logo
- Two primary buttons: "Sign In" and "Create Account"
- No header, bottom inset: insets.bottom + Spacing.xl

**Login/Register**:
- Transparent header with back button
- Scrollable form
- Email/password fields with validation
- Google Sign-In button (branded)
- Submit button below form
- Top inset: headerHeight + Spacing.xl

### Feed Screen
**Layout**:
- Transparent header with app logo (left), bell icon (right)
- Scrollable FlatList
- Floating Create FAB (bottom-right)
- Bottom inset: tabBarHeight + Spacing.xl
- Top inset: headerHeight + Spacing.xl

**Post Card Component**:
- White background (dark mode: dark gray)
- Rounded corners (12px)
- User avatar + nickname + timestamp header
- Text content with hashtag highlighting (primary color)
- Media (image/video) full-width within card
- Reaction bar: like count, comment count, share icon
- Subtle shadow: shadowOffset {width: 0, height: 1}, shadowOpacity: 0.08, shadowRadius: 3

### Communities Screen
**Layout**:
- Default header with "Communities" title
- Search bar below header
- Category filter chips (horizontal scroll)
- Scrollable grid (2 columns)
- Top inset: Spacing.xl
- Bottom inset: tabBarHeight + Spacing.xl

**Community Card**:
- Cover image background
- Gradient overlay (bottom)
- Community name + member count (white text)
- Category badge (top-right)
- Rounded corners (16px)

### Community Detail
**Layout**:
- Custom header with community cover (parallax on scroll)
- Community name, description, member count
- Tab navigation: Posts, Members, About
- Join/Leave button (header right)
- Scrollable content
- Role indicators for moderators/owners (colored badges)

### Chat List Screen
**Layout**:
- Default header with "Chats" title, search icon (right)
- Scrollable list
- Unread message badges (red dot with count)
- Friend requests section (top)
- Bottom inset: tabBarHeight + Spacing.xl

**Chat Item**:
- User avatar with online status indicator (green dot)
- Name + last message preview
- Timestamp (right-aligned, gray)
- Typing indicator animation when active

### Chat Room Screen
**Layout**:
- Custom header: avatar + name + online status
- Inverted FlatList (messages from bottom)
- Message input bar (fixed bottom)
- Send button (only enabled when text present)
- Top inset: headerHeight + Spacing.xl
- Bottom inset: insets.bottom + Spacing.xl

**Message Bubble**:
- Sent messages: right-aligned, primary color background
- Received messages: left-aligned, light gray background
- Max width: 75% of screen
- Rounded corners (18px), tail on sender side
- Timestamp below (small, gray)

### Profile Screen
**Layout**:
- Custom header with large avatar (centered)
- Gradient background (top section)
- Nickname + bio
- XP bar with level indicator
- Stats row: Posts, Communities, Friends
- Tab navigation: Posts, Achievements, Communities
- Edit Profile button (header right, only on My Profile)

## Design System

### Color Palette
- **Primary**: Vibrant Purple (#8B5CF6)
- **Secondary**: Electric Blue (#3B82F6)
- **Accent**: Pink (#EC4899)
- **Success**: Green (#10B981)
- **Warning**: Amber (#F59E0B)
- **Error**: Red (#EF4444)
- **Background Light**: White (#FFFFFF)
- **Background Dark**: Near Black (#0F0F0F)
- **Surface Light**: Light Gray (#F3F4F6)
- **Surface Dark**: Dark Gray (#1F1F1F)
- **Text Primary**: Near Black (#171717) / White (#F9FAFB)
- **Text Secondary**: Gray (#6B7280)

### Typography
- **Headers**: System Bold, 24-32px
- **Subheaders**: System Semibold, 18-20px
- **Body**: System Regular, 15-16px
- **Captions**: System Regular, 12-13px
- **Buttons**: System Semibold, 16px

### Visual Design
- **Icons**: Feather icons from @expo/vector-icons
- **Spacing**: 4, 8, 12, 16, 24, 32, 48px
- **Border Radius**: 8px (small), 12px (medium), 16px (large), 24px (extra-large)
- **Touchable Feedback**: Opacity 0.7 on press for most elements
- **Floating Buttons**: Shadow - shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2
- **Cards**: Minimal shadow for depth
- **Online Status**: 10px green circle with white border
- **Role Badges**: Small pill with colored background (Owner: gold, Moderator: green, Member: gray)
- **XP Bar**: Gradient-filled progress bar with level number overlay

### Required Assets
**User Avatars** (8 presets):
1. Anime-style character with blue hair
2. Anime-style character with pink hair
3. Gaming controller icon (stylized)
4. Cat mascot (anime style)
5. Robot character
6. Music note theme
7. Star/galaxy theme
8. Abstract colorful pattern

**App Icon**: 
- Purple gradient with stylized "A+" symbol

**Empty States**:
- Illustrated empty feed (user looking at phone)
- Illustrated empty chat (speech bubbles)
- Illustrated empty communities (group of people)

### Accessibility
- Minimum touch target: 44x44px
- Color contrast ratio: 4.5:1 for text
- All icons paired with labels in navigation
- Loading states for all async operations
- Error states with clear messaging
- Haptic feedback on important actions (like, send message)