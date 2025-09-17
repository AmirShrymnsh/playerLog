# 📊 Playlog Database Schema

## 🗄️ Core Tables

### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    steam_id VARCHAR(50) UNIQUE,
    avatar_data JSONB, -- Avatar customization data
    profile_theme VARCHAR(50) DEFAULT 'default',
    bio TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    last_login TIMESTAMP,
    is_verified BOOLEAN DEFAULT FALSE,
    privacy_settings JSONB DEFAULT '{}'
);
```

### Games Table
```sql
CREATE TABLE games (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    steam_app_id INTEGER UNIQUE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    cover_image_url VARCHAR(500),
    release_date DATE,
    developer VARCHAR(255),
    publisher VARCHAR(255),
    genres TEXT[], -- Array of genres
    platforms TEXT[], -- Array of platforms
    metacritic_score INTEGER,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### User Games Table (Logging)
```sql
CREATE TABLE user_games (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    game_id UUID REFERENCES games(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL CHECK (status IN ('backlog', 'playing', 'finished', 'abandoned')),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    review TEXT,
    playtime_hours DECIMAL(8,2) DEFAULT 0,
    date_started DATE,
    date_finished DATE,
    emoji_reactions TEXT[], -- Array of emoji reactions
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, game_id)
);
```

### Achievements Table
```sql
CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    game_id UUID REFERENCES games(id) ON DELETE CASCADE,
    steam_achievement_id VARCHAR(100),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    icon_url VARCHAR(500),
    category VARCHAR(50) CHECK (category IN ('time_based', 'game_specific', 'social', 'meme', 'steam_verified')),
    difficulty VARCHAR(20) DEFAULT 'normal',
    points INTEGER DEFAULT 0,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### User Achievements Table
```sql
CREATE TABLE user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP DEFAULT NOW(),
    verification_status VARCHAR(20) DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
    proof_url VARCHAR(500), -- Video/image proof for manual submissions
    verified_by UUID REFERENCES users(id),
    verified_at TIMESTAMP,
    UNIQUE(user_id, achievement_id)
);
```

### Clips Table (Glitch & Moment Feed)
```sql
CREATE TABLE clips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    game_id UUID REFERENCES games(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    video_url VARCHAR(500) NOT NULL,
    thumbnail_url VARCHAR(500),
    duration_seconds INTEGER,
    tags TEXT[], -- Array of meme tags
    view_count INTEGER DEFAULT 0,
    like_count INTEGER DEFAULT 0,
    is_public BOOLEAN DEFAULT TRUE,
    moderation_status VARCHAR(20) DEFAULT 'pending' CHECK (moderation_status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Speedruns Table
```sql
CREATE TABLE speedruns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    game_id UUID REFERENCES games(id) ON DELETE CASCADE,
    category VARCHAR(50) NOT NULL, -- Any%, 100%, No Glitch, etc.
    time_seconds INTEGER NOT NULL,
    video_url VARCHAR(500) NOT NULL,
    verification_status VARCHAR(20) DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
    verified_by UUID REFERENCES users(id),
    verified_at TIMESTAMP,
    platform VARCHAR(50),
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Communities Table (Game Clubs)
```sql
CREATE TABLE communities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    game_id UUID REFERENCES games(id),
    avatar_url VARCHAR(500),
    member_count INTEGER DEFAULT 0,
    is_public BOOLEAN DEFAULT TRUE,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Community Members Table
```sql
CREATE TABLE community_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    community_id UUID REFERENCES communities(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('member', 'moderator', 'admin')),
    joined_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(community_id, user_id)
);
```

### Posts Table (Community Posts)
```sql
CREATE TABLE posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    community_id UUID REFERENCES communities(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255),
    content TEXT NOT NULL,
    post_type VARCHAR(20) DEFAULT 'text' CHECK (post_type IN ('text', 'poll', 'clip', 'achievement')),
    poll_data JSONB, -- For poll posts
    like_count INTEGER DEFAULT 0,
    comment_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Comments Table
```sql
CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    parent_comment_id UUID REFERENCES comments(id), -- For nested comments
    like_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Friends Table
```sql
CREATE TABLE friends (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    friend_id UUID REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'blocked')),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(user_id, friend_id)
);
```

### Notifications Table
```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- 'friend_request', 'achievement_unlocked', 'new_clip', etc.
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSONB, -- Additional data for the notification
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);
```

## 🔗 Key Relationships

### User-Game Relationships
- Users can log multiple games (user_games)
- Users can unlock multiple achievements (user_achievements)
- Users can upload multiple clips (clips)
- Users can submit multiple speedruns (speedruns)

### Social Relationships
- Users can be friends with multiple users (friends)
- Users can join multiple communities (community_members)
- Users can create multiple posts (posts)
- Users can comment on multiple posts (comments)

### Content Relationships
- Games can have multiple achievements (achievements)
- Games can have multiple clips (clips)
- Games can have multiple speedruns (speedruns)
- Communities can be game-specific (communities.game_id)

## 📈 Indexes for Performance

```sql
-- User lookups
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_steam_id ON users(steam_id);
CREATE INDEX idx_users_email ON users(email);

-- Game lookups
CREATE INDEX idx_games_steam_app_id ON games(steam_app_id);
CREATE INDEX idx_games_name ON games(name);

-- User game relationships
CREATE INDEX idx_user_games_user_id ON user_games(user_id);
CREATE INDEX idx_user_games_game_id ON user_games(game_id);
CREATE INDEX idx_user_games_status ON user_games(status);

-- Achievement tracking
CREATE INDEX idx_user_achievements_user_id ON user_achievements(user_id);
CREATE INDEX idx_user_achievements_achievement_id ON user_achievements(achievement_id);

-- Content discovery
CREATE INDEX idx_clips_game_id ON clips(game_id);
CREATE INDEX idx_clips_created_at ON clips(created_at);
CREATE INDEX idx_clips_like_count ON clips(like_count);

-- Speedrun leaderboards
CREATE INDEX idx_speedruns_game_category ON speedruns(game_id, category);
CREATE INDEX idx_speedruns_time ON speedruns(time_seconds);

-- Social features
CREATE INDEX idx_friends_user_id ON friends(user_id);
CREATE INDEX idx_friends_status ON friends(status);
CREATE INDEX idx_community_members_community_id ON community_members(community_id);

-- Notifications
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
```

## 🔄 Data Synchronization

### Steam API Integration
- Sync user's game library on login
- Update playtime and achievements periodically
- Handle new game releases and updates

### Speedrun.com Integration
- Import verified speedrun times
- Sync leaderboard data
- Cross-reference verification status

## 🛡️ Data Security & Privacy

### User Privacy
- Privacy settings control data visibility
- Optional public/private game logs
- Granular control over achievement sharing

### Content Moderation
- Community-driven verification system
- Automated content filtering
- Manual review for flagged content

### Data Retention
- User data retention policies
- Anonymized analytics data
- GDPR compliance considerations 