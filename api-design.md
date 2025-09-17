# 🔌 Playlog API Design

## 🏗️ API Architecture

### Base URL
```
Production: https://api.playlog.com/v1
Development: https://dev-api.playlog.com/v1
```

### Authentication
- **JWT Tokens** for user authentication
- **OAuth 2.0** for Steam, Google, Apple integration
- **API Keys** for third-party integrations

### Response Format
```json
{
  "success": true,
  "data": {},
  "message": "Operation successful",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## 👤 User Management

### Authentication Endpoints

#### POST /auth/register
```json
{
  "username": "gamer123",
  "email": "gamer@example.com",
  "password": "securepassword123",
  "avatar_data": {
    "base": "default",
    "hair": "spiky",
    "eyes": "blue",
    "accessories": []
  }
}
```

#### POST /auth/login
```json
{
  "email": "gamer@example.com",
  "password": "securepassword123"
}
```

#### POST /auth/steam
```json
{
  "steam_token": "steam_oauth_token_here"
}
```

#### POST /auth/refresh
```json
{
  "refresh_token": "refresh_token_here"
}
```

### User Profile Endpoints

#### GET /users/profile
```json
{
  "id": "uuid",
  "username": "gamer123",
  "email": "gamer@example.com",
  "avatar_data": {
    "base": "default",
    "hair": "spiky",
    "eyes": "blue",
    "accessories": ["boss_hat", "glitch_aura"]
  },
  "profile_theme": "elden_ring_dark",
  "bio": "Casual gamer who loves RPGs",
  "stats": {
    "games_logged": 45,
    "achievements_unlocked": 127,
    "clips_uploaded": 23,
    "speedruns_submitted": 5
  },
  "created_at": "2024-01-01T00:00:00Z",
  "last_login": "2024-01-15T10:30:00Z"
}
```

#### PUT /users/profile
```json
{
  "username": "new_username",
  "bio": "Updated bio",
  "avatar_data": {
    "base": "default",
    "hair": "long",
    "eyes": "green",
    "accessories": ["boss_hat"]
  },
  "privacy_settings": {
    "profile_public": true,
    "game_logs_public": true,
    "achievements_public": true
  }
}
```

#### GET /users/{username}/profile
```json
{
  "id": "uuid",
  "username": "gamer123",
  "avatar_data": {
    "base": "default",
    "hair": "spiky",
    "eyes": "blue",
    "accessories": ["boss_hat", "glitch_aura"]
  },
  "profile_theme": "elden_ring_dark",
  "bio": "Casual gamer who loves RPGs",
  "stats": {
    "games_logged": 45,
    "achievements_unlocked": 127,
    "clips_uploaded": 23,
    "speedruns_submitted": 5
  },
  "recent_activity": [
    {
      "type": "game_logged",
      "game": {
        "id": "uuid",
        "name": "Elden Ring",
        "cover_image_url": "https://..."
      },
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ]
}
```

## 🎮 Game Management

### Game Catalog Endpoints

#### GET /games
```json
{
  "games": [
    {
      "id": "uuid",
      "steam_app_id": 1245620,
      "name": "Elden Ring",
      "description": "An action RPG...",
      "cover_image_url": "https://...",
      "release_date": "2022-02-25",
      "developer": "FromSoftware",
      "publisher": "Bandai Namco",
      "genres": ["Action", "RPG"],
      "platforms": ["PC", "PS5", "Xbox Series X"],
      "metacritic_score": 96
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 15000,
    "total_pages": 750
  }
}
```

#### GET /games/search
```json
{
  "query": "elden ring",
  "filters": {
    "genres": ["RPG"],
    "platforms": ["PC"],
    "min_rating": 4
  }
}
```

#### GET /games/{id}
```json
{
  "id": "uuid",
  "steam_app_id": 1245620,
  "name": "Elden Ring",
  "description": "An action RPG...",
  "cover_image_url": "https://...",
  "release_date": "2022-02-25",
  "developer": "FromSoftware",
  "publisher": "Bandai Namco",
  "genres": ["Action", "RPG"],
  "platforms": ["PC", "PS5", "Xbox Series X"],
  "metacritic_score": 96,
  "community_stats": {
    "total_logs": 15420,
    "average_rating": 4.7,
    "total_reviews": 8920
  },
  "achievements": [
    {
      "id": "uuid",
      "name": "Elden Lord",
      "description": "Become the Elden Lord",
      "icon_url": "https://...",
      "unlock_rate": 12.5
    }
  ]
}
```

### User Game Logging Endpoints

#### POST /users/games
```json
{
  "game_id": "uuid",
  "status": "playing",
  "rating": 5,
  "review": "Absolutely incredible game! 🔥",
  "playtime_hours": 45.5,
  "date_started": "2024-01-01",
  "emoji_reactions": ["🔥", "💀", "😂"]
}
```

#### GET /users/{username}/games
```json
{
  "games": [
    {
      "id": "uuid",
      "game": {
        "id": "uuid",
        "name": "Elden Ring",
        "cover_image_url": "https://..."
      },
      "status": "playing",
      "rating": 5,
      "review": "Absolutely incredible game! 🔥",
      "playtime_hours": 45.5,
      "date_started": "2024-01-01",
      "date_finished": null,
      "emoji_reactions": ["🔥", "💀", "😂"],
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "stats": {
    "total_games": 45,
    "playing": 3,
    "finished": 38,
    "backlog": 4,
    "abandoned": 0
  }
}
```

#### PUT /users/games/{id}
```json
{
  "status": "finished",
  "rating": 5,
  "review": "Completed! What an amazing journey!",
  "playtime_hours": 67.2,
  "date_finished": "2024-01-15",
  "emoji_reactions": ["🔥", "💀", "😂", "👑"]
}
```

## 🏆 Achievement System

### Achievement Endpoints

#### GET /achievements
```json
{
  "achievements": [
    {
      "id": "uuid",
      "game_id": "uuid",
      "game_name": "Elden Ring",
      "steam_achievement_id": "ACH_ELDEN_LORD",
      "name": "Elden Lord",
      "description": "Become the Elden Lord",
      "icon_url": "https://...",
      "category": "game_specific",
      "difficulty": "legendary",
      "points": 100,
      "is_verified": true,
      "unlock_rate": 12.5
    }
  ]
}
```

#### GET /users/{username}/achievements
```json
{
  "achievements": [
    {
      "id": "uuid",
      "achievement": {
        "id": "uuid",
        "name": "Elden Lord",
        "description": "Become the Elden Lord",
        "icon_url": "https://...",
        "category": "game_specific",
        "difficulty": "legendary",
        "points": 100
      },
      "game": {
        "id": "uuid",
        "name": "Elden Ring"
      },
      "unlocked_at": "2024-01-15T10:30:00Z",
      "verification_status": "verified",
      "proof_url": null
    }
  ],
  "stats": {
    "total_achievements": 127,
    "verified": 120,
    "self_logged": 7,
    "total_points": 8500
  }
}
```

#### POST /users/achievements
```json
{
  "achievement_id": "uuid",
  "proof_url": "https://youtube.com/watch?v=...",
  "notes": "Check at 2:30 for the achievement unlock"
}
```

#### POST /achievements/verify/{id}
```json
{
  "verification_status": "verified",
  "notes": "Video proof confirms achievement unlock"
}
```

## 📽 Clip & Moment System

### Clip Endpoints

#### POST /clips
```json
{
  "title": "Epic Boss Fight Fail 😂",
  "description": "This boss absolutely destroyed me",
  "game_id": "uuid",
  "video_url": "https://youtube.com/watch?v=...",
  "thumbnail_url": "https://...",
  "duration_seconds": 45,
  "tags": ["rage_quit", "boss_fight", "fail"]
}
```

#### GET /clips
```json
{
  "clips": [
    {
      "id": "uuid",
      "title": "Epic Boss Fight Fail 😂",
      "description": "This boss absolutely destroyed me",
      "user": {
        "id": "uuid",
        "username": "gamer123",
        "avatar_data": {}
      },
      "game": {
        "id": "uuid",
        "name": "Elden Ring",
        "cover_image_url": "https://..."
      },
      "video_url": "https://youtube.com/watch?v=...",
      "thumbnail_url": "https://...",
      "duration_seconds": 45,
      "tags": ["rage_quit", "boss_fight", "fail"],
      "view_count": 1250,
      "like_count": 89,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 5000
  }
}
```

#### GET /clips/trending
```json
{
  "period": "week",
  "clips": [
    {
      "id": "uuid",
      "title": "Epic Boss Fight Fail 😂",
      "like_count": 89,
      "view_count": 1250,
      "growth_rate": 15.5
    }
  ]
}
```

#### POST /clips/{id}/like
```json
{
  "action": "like" // or "unlike"
}
```

## 🏁 Speedrun System

### Speedrun Endpoints

#### POST /speedruns
```json
{
  "game_id": "uuid",
  "category": "any_percent",
  "time_seconds": 3600,
  "video_url": "https://youtube.com/watch?v=...",
  "platform": "PC",
  "notes": "First attempt, room for improvement"
}
```

#### GET /speedruns/leaderboard
```json
{
  "game_id": "uuid",
  "category": "any_percent",
  "leaderboard": [
    {
      "rank": 1,
      "user": {
        "id": "uuid",
        "username": "speedrunner123",
        "avatar_data": {}
      },
      "time_seconds": 3200,
      "time_formatted": "53:20",
      "platform": "PC",
      "verified_at": "2024-01-15T10:30:00Z",
      "video_url": "https://youtube.com/watch?v=..."
    }
  ]
}
```

#### GET /speedruns/user/{username}
```json
{
  "speedruns": [
    {
      "id": "uuid",
      "game": {
        "id": "uuid",
        "name": "Elden Ring"
      },
      "category": "any_percent",
      "time_seconds": 3600,
      "time_formatted": "1:00:00",
      "platform": "PC",
      "verification_status": "verified",
      "rank": 15,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

## 💬 Social Features

### Friend System

#### POST /friends/request
```json
{
  "friend_username": "gamer456"
}
```

#### GET /friends
```json
{
  "friends": [
    {
      "id": "uuid",
      "username": "gamer456",
      "avatar_data": {},
      "status": "online",
      "last_activity": "2024-01-15T10:30:00Z"
    }
  ],
  "pending_requests": [
    {
      "id": "uuid",
      "username": "gamer789",
      "avatar_data": {},
      "requested_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

#### POST /friends/{id}/accept
```json
{
  "action": "accept" // or "reject"
}
```

### Community System

#### POST /communities
```json
{
  "name": "Elden Ring Masters",
  "description": "A community for Elden Ring enthusiasts",
  "game_id": "uuid",
  "is_public": true
}
```

#### GET /communities
```json
{
  "communities": [
    {
      "id": "uuid",
      "name": "Elden Ring Masters",
      "description": "A community for Elden Ring enthusiasts",
      "game": {
        "id": "uuid",
        "name": "Elden Ring",
        "cover_image_url": "https://..."
      },
      "member_count": 1250,
      "is_public": true,
      "created_by": {
        "id": "uuid",
        "username": "gamer123"
      }
    }
  ]
}
```

#### POST /communities/{id}/join
```json
{
  "action": "join" // or "leave"
}
```

#### POST /communities/{id}/posts
```json
{
  "title": "Best boss fight?",
  "content": "What's your favorite boss fight in Elden Ring?",
  "post_type": "poll",
  "poll_data": {
    "options": ["Malenia", "Radagon", "Godrick", "Other"],
    "duration_hours": 24
  }
}
```

## 🔄 Steam Integration

### Steam Sync Endpoints

#### POST /steam/sync
```json
{
  "steam_id": "76561198123456789"
}
```

#### GET /steam/games
```json
{
  "games": [
    {
      "steam_app_id": 1245620,
      "name": "Elden Ring",
      "playtime_hours": 67.2,
      "last_played": "2024-01-15T10:30:00Z",
      "achievements": [
        {
          "steam_achievement_id": "ACH_ELDEN_LORD",
          "name": "Elden Lord",
          "unlocked_at": "2024-01-15T10:30:00Z"
        }
      ]
    }
  ]
}
```

#### POST /steam/disconnect
```json
{
  "steam_id": "76561198123456789"
}
```

## 🔍 Search & Discovery

### Search Endpoints

#### GET /search
```json
{
  "query": "elden ring",
  "types": ["games", "users", "clips", "communities"],
  "filters": {
    "genres": ["RPG"],
    "platforms": ["PC"],
    "date_range": "last_month"
  }
}
```

#### GET /discover
```json
{
  "trending_games": [
    {
      "id": "uuid",
      "name": "Elden Ring",
      "cover_image_url": "https://...",
      "trend_score": 95.5
    }
  ],
  "popular_clips": [
    {
      "id": "uuid",
      "title": "Epic Boss Fight Fail 😂",
      "like_count": 89,
      "view_count": 1250
    }
  ],
  "active_communities": [
    {
      "id": "uuid",
      "name": "Elden Ring Masters",
      "member_count": 1250,
      "recent_activity": 45
    }
  ]
}
```

## 📊 Analytics & Stats

### Stats Endpoints

#### GET /users/{username}/stats
```json
{
  "gaming_stats": {
    "total_playtime_hours": 1250.5,
    "games_completed": 38,
    "average_rating": 4.2,
    "favorite_genre": "RPG",
    "most_played_game": {
      "id": "uuid",
      "name": "Elden Ring",
      "playtime_hours": 67.2
    }
  },
  "social_stats": {
    "friends_count": 45,
    "communities_joined": 12,
    "clips_uploaded": 23,
    "achievements_shared": 89
  },
  "achievement_stats": {
    "total_achievements": 127,
    "verified_achievements": 120,
    "self_logged_achievements": 7,
    "total_points": 8500,
    "rarest_achievement": {
      "id": "uuid",
      "name": "Speed Demon",
      "unlock_rate": 2.5
    }
  }
}
```

#### GET /games/{id}/stats
```json
{
  "community_stats": {
    "total_logs": 15420,
    "average_rating": 4.7,
    "total_reviews": 8920,
    "total_playtime_hours": 1250000,
    "achievement_completion_rate": 45.2
  },
  "popular_clips": [
    {
      "id": "uuid",
      "title": "Epic Boss Fight Fail 😂",
      "like_count": 89,
      "view_count": 1250
    }
  ],
  "speedrun_leaderboard": [
    {
      "rank": 1,
      "username": "speedrunner123",
      "time_seconds": 3200,
      "time_formatted": "53:20"
    }
  ]
}
```

## 🔔 Notifications

### Notification Endpoints

#### GET /notifications
```json
{
  "notifications": [
    {
      "id": "uuid",
      "type": "friend_request",
      "title": "New Friend Request",
      "message": "gamer456 wants to be your friend",
      "data": {
        "friend_id": "uuid",
        "friend_username": "gamer456"
      },
      "is_read": false,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "unread_count": 5
}
```

#### POST /notifications/{id}/read
```json
{
  "action": "read" // or "unread"
}
```

#### POST /notifications/read-all
```json
{
  "action": "read_all"
}
```

## 🛡️ Error Handling

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "field": "email",
      "issue": "Invalid email format"
    }
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Common Error Codes
- `AUTHENTICATION_REQUIRED` - User not authenticated
- `PERMISSION_DENIED` - User lacks required permissions
- `RESOURCE_NOT_FOUND` - Requested resource doesn't exist
- `VALIDATION_ERROR` - Invalid input data
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `STEAM_API_ERROR` - Steam API integration error

## 📈 Rate Limiting

### Rate Limits
- **Authenticated users**: 1000 requests/hour
- **Guest users**: 100 requests/hour
- **Steam sync**: 10 requests/hour per user
- **File uploads**: 50 requests/hour per user

### Rate Limit Headers
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1642233600
```

## 🔐 Security

### API Security
- **HTTPS only** for all endpoints
- **JWT token validation** for protected routes
- **CORS configuration** for web client
- **Input validation** and sanitization
- **SQL injection prevention** with parameterized queries

### Data Privacy
- **User consent** for data sharing
- **Privacy settings** control data visibility
- **GDPR compliance** for EU users
- **Data retention policies** for user data 