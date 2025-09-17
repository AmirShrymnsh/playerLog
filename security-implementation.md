# 🛡️ Playlog Security Implementation

## 🔐 Authentication & Authorization

### Password Security
```typescript
// Password hashing with bcrypt
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 12;

export class PasswordService {
  static async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, SALT_ROUNDS);
  }

  static async verifyPassword(password: string, hash: string): Promise<boolean> {
    return await bcrypt.compare(password, hash);
  }

  static validatePasswordStrength(password: string): boolean {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    return password.length >= minLength && 
           hasUpperCase && 
           hasLowerCase && 
           hasNumbers && 
           hasSpecialChar;
  }
}
```

### JWT Token Management
```typescript
import jwt from 'jsonwebtoken';
import { randomBytes } from 'crypto';

export class TokenService {
  private static readonly ACCESS_TOKEN_SECRET = process.env.JWT_ACCESS_SECRET!;
  private static readonly REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_SECRET!;
  private static readonly ACCESS_TOKEN_EXPIRY = '15m';
  private static readonly REFRESH_TOKEN_EXPIRY = '7d';

  static generateAccessToken(userId: string, username: string): string {
    return jwt.sign(
      { userId, username, type: 'access' },
      this.ACCESS_TOKEN_SECRET,
      { expiresIn: this.ACCESS_TOKEN_EXPIRY }
    );
  }

  static generateRefreshToken(userId: string): string {
    const tokenId = randomBytes(32).toString('hex');
    return jwt.sign(
      { userId, tokenId, type: 'refresh' },
      this.REFRESH_TOKEN_SECRET,
      { expiresIn: this.REFRESH_TOKEN_EXPIRY }
    );
  }

  static verifyAccessToken(token: string): any {
    try {
      return jwt.verify(token, this.ACCESS_TOKEN_SECRET);
    } catch (error) {
      throw new Error('Invalid access token');
    }
  }

  static verifyRefreshToken(token: string): any {
    try {
      return jwt.verify(token, this.REFRESH_TOKEN_SECRET);
    } catch (error) {
      throw new Error('Invalid refresh token');
    }
  }
}
```

### Authentication Middleware
```typescript
import { Request, Response, NextFunction } from 'express';
import { TokenService } from '../services/TokenService';

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    username: string;
  };
}

export const authenticateToken = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ error: 'Access token required' });
    return;
  }

  try {
    const decoded = TokenService.verifyAccessToken(token);
    req.user = {
      userId: decoded.userId,
      username: decoded.username
    };
    next();
  } catch (error) {
    res.status(403).json({ error: 'Invalid or expired token' });
  }
};

export const requireRole = (roles: string[]) => {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

    // Check user role from database
    const user = await UserService.getUserById(req.user.userId);
    if (!user || !roles.includes(user.role)) {
      res.status(403).json({ error: 'Insufficient permissions' });
      return;
    }

    next();
  };
};
```

## 🔒 Data Protection & Privacy

### Environment Variables Configuration
```bash
# .env.example
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/playlog"

# JWT Secrets (generate with: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")
JWT_ACCESS_SECRET="your-64-character-access-secret-here"
JWT_REFRESH_SECRET="your-64-character-refresh-secret-here"

# OAuth Secrets
STEAM_API_KEY="your-steam-api-key"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
APPLE_CLIENT_ID="your-apple-client-id"
APPLE_PRIVATE_KEY="your-apple-private-key"

# AWS S3
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="playlog-uploads"

# Redis
REDIS_URL="redis://localhost:6379"

# API Keys
SPEEDRUN_API_KEY="your-speedrun-api-key"

# Security
SESSION_SECRET="your-session-secret"
CORS_ORIGIN="https://playlog.com"
```

### Data Sanitization & Validation
```typescript
import { z } from 'zod';
import DOMPurify from 'isomorphic-dompurify';

// Input validation schemas
export const UserRegistrationSchema = z.object({
  username: z.string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must be less than 30 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
           'Password must contain uppercase, lowercase, number, and special character'),
  avatarData: z.object({
    base: z.string(),
    hair: z.string().optional(),
    eyes: z.string().optional(),
    accessories: z.array(z.string())
  }).optional()
});

export const GameLogSchema = z.object({
  gameId: z.string().uuid(),
  status: z.enum(['playing', 'finished', 'backlog', 'abandoned']),
  rating: z.number().min(1).max(5).optional(),
  review: z.string().max(1000, 'Review must be less than 1000 characters').optional(),
  playtimeHours: z.number().min(0).max(9999).optional(),
  dateStarted: z.string().datetime().optional(),
  dateFinished: z.string().datetime().optional(),
  emojiReactions: z.array(z.string().max(10)).optional(),
  isPublic: z.boolean().default(true)
});

// Data sanitization
export class DataSanitizer {
  static sanitizeHtml(input: string): string {
    return DOMPurify.sanitize(input, {
      ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a'],
      ALLOWED_ATTR: ['href'],
      ALLOW_DATA_ATTR: false
    });
  }

  static sanitizeFilename(filename: string): string {
    // Remove path traversal and special characters
    return filename
      .replace(/[^a-zA-Z0-9.-]/g, '_')
      .replace(/\.{2,}/g, '.')
      .substring(0, 255);
  }

  static validateFileType(mimetype: string): boolean {
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'video/mp4',
      'video/webm',
      'video/quicktime'
    ];
    return allowedTypes.includes(mimetype);
  }

  static validateFileSize(size: number, maxSize: number = 100 * 1024 * 1024): boolean {
    return size <= maxSize; // 100MB default
  }
}
```

### Database Security with Prisma
```typescript
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id              String   @id @default(cuid())
  username        String   @unique
  email           String   @unique
  passwordHash    String?  // Null for OAuth users
  steamId         String?  @unique
  avatarData      Json?
  profileTheme    String   @default("default")
  bio             String?
  isVerified      Boolean  @default(false)
  role            Role     @default(USER)
  privacySettings Json     @default("{}")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  lastLogin       DateTime?

  // Relations
  gameLogs        GameLog[]
  achievements    UserAchievement[]
  clips           Clip[]
  speedruns       Speedrun[]
  friends         Friend[] @relation("UserFriends")
  friendsOf       Friend[] @relation("FriendsUser")
  communities     CommunityMember[]
  posts           Post[]
  comments        Comment[]
  notifications   Notification[]

  @@map("users")
}

enum Role {
  USER
  MODERATOR
  ADMIN
}

// Additional models with proper relationships...
```

### Secure Database Queries
```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class UserService {
  static async getUserById(userId: string, requestingUserId?: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        avatarData: true,
        profileTheme: true,
        bio: true,
        createdAt: true,
        privacySettings: true,
        // Only include sensitive data if user is requesting their own profile
        email: requestingUserId === userId,
        steamId: requestingUserId === userId,
        role: requestingUserId === userId,
        isVerified: requestingUserId === userId
      }
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Check privacy settings
    const privacySettings = user.privacySettings as any;
    if (requestingUserId !== userId && !privacySettings.profilePublic) {
      throw new Error('Profile is private');
    }

    return user;
  }

  static async updateUserProfile(userId: string, data: any) {
    // Validate that user can only update their own profile
    const sanitizedData = {
      username: data.username ? DataSanitizer.sanitizeHtml(data.username) : undefined,
      bio: data.bio ? DataSanitizer.sanitizeHtml(data.bio) : undefined,
      avatarData: data.avatarData,
      profileTheme: data.profileTheme,
      privacySettings: data.privacySettings
    };

    return await prisma.user.update({
      where: { id: userId },
      data: sanitizedData,
      select: {
        id: true,
        username: true,
        avatarData: true,
        profileTheme: true,
        bio: true,
        privacySettings: true,
        updatedAt: true
      }
    });
  }
}
```

## 🚫 Input Validation & XSS Prevention

### Request Validation Middleware
```typescript
import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

export const validateRequest = (schema: z.ZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedData = await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params
      });

      req.body = validatedData.body;
      req.query = validatedData.query;
      req.params = validatedData.params;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation failed',
          details: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  };
};

// Usage in routes
app.post('/users/games', 
  validateRequest(GameLogSchema),
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response) => {
    // Request body is now validated and sanitized
    const gameLog = await GameLogService.createGameLog(req.user!.userId, req.body);
    res.json({ success: true, data: gameLog });
  }
);
```

### XSS Prevention
```typescript
// Content Security Policy middleware
export const cspMiddleware = (req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Content-Security-Policy', [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https: blob:",
    "media-src 'self' https:",
    "connect-src 'self' https://api.playlog.com https://api.steampowered.com",
    "frame-src 'self' https://www.youtube.com https://player.vimeo.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'"
  ].join('; '));

  next();
};

// Additional security headers
export const securityHeaders = (req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  
  next();
};
```

## 📁 File Upload Security

### Secure File Upload Service
```typescript
import AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';
import { DataSanitizer } from './DataSanitizer';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

export class FileUploadService {
  static async uploadFile(
    file: Express.Multer.File,
    userId: string,
    fileType: 'avatar' | 'clip' | 'achievement-proof'
  ): Promise<string> {
    // Validate file type
    if (!DataSanitizer.validateFileType(file.mimetype)) {
      throw new Error('Invalid file type');
    }

    // Validate file size
    const maxSizes = {
      avatar: 5 * 1024 * 1024, // 5MB
      clip: 100 * 1024 * 1024, // 100MB
      'achievement-proof': 50 * 1024 * 1024 // 50MB
    };

    if (!DataSanitizer.validateFileSize(file.size, maxSizes[fileType])) {
      throw new Error('File too large');
    }

    // Generate secure filename
    const fileExtension = file.originalname.split('.').pop();
    const secureFilename = `${uuidv4()}.${fileExtension}`;
    const key = `uploads/${fileType}/${userId}/${secureFilename}`;

    // Upload to S3 with proper ACL
    const uploadParams = {
      Bucket: process.env.AWS_S3_BUCKET!,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
      ACL: 'private', // Private by default
      Metadata: {
        uploadedBy: userId,
        originalName: DataSanitizer.sanitizeFilename(file.originalname),
        fileType: fileType
      }
    };

    const result = await s3.upload(uploadParams).promise();
    return result.Key;
  }

  static async generateSignedUrl(key: string, expiresIn: number = 3600): Promise<string> {
    const params = {
      Bucket: process.env.AWS_S3_BUCKET!,
      Key: key,
      Expires: expiresIn
    };

    return s3.getSignedUrl('getObject', params);
  }

  static async deleteFile(key: string): Promise<void> {
    const params = {
      Bucket: process.env.AWS_S3_BUCKET!,
      Key: key
    };

    await s3.deleteObject(params).promise();
  }
}
```

## 🚦 Rate Limiting & DDoS Protection

### Rate Limiting Implementation
```typescript
import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

// General rate limiting
export const generalLimiter = rateLimit({
  store: new RedisStore({
    client: redis,
    prefix: 'rate_limit:general'
  }),
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests, please try again later.',
    retryAfter: '15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Authentication rate limiting
export const authLimiter = rateLimit({
  store: new RedisStore({
    client: redis,
    prefix: 'rate_limit:auth'
  }),
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 login attempts per windowMs
  message: {
    error: 'Too many login attempts, please try again later.',
    retryAfter: '15 minutes'
  },
  skipSuccessfulRequests: true
});

// File upload rate limiting
export const uploadLimiter = rateLimit({
  store: new RedisStore({
    client: redis,
    prefix: 'rate_limit:upload'
  }),
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // Limit each user to 10 uploads per hour
  message: {
    error: 'Upload limit exceeded, please try again later.',
    retryAfter: '1 hour'
  },
  keyGenerator: (req: AuthenticatedRequest) => req.user?.userId || req.ip
});

// Steam API rate limiting
export const steamApiLimiter = rateLimit({
  store: new RedisStore({
    client: redis,
    prefix: 'rate_limit:steam'
  }),
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // Limit each user to 10 Steam API calls per hour
  message: {
    error: 'Steam API limit exceeded, please try again later.',
    retryAfter: '1 hour'
  },
  keyGenerator: (req: AuthenticatedRequest) => req.user?.userId || req.ip
});
```

## 🔐 CORS Configuration

### Secure CORS Setup
```typescript
import cors from 'cors';

const allowedOrigins = [
  'https://playlog.com',
  'https://www.playlog.com',
  'https://app.playlog.com'
];

if (process.env.NODE_ENV === 'development') {
  allowedOrigins.push('http://localhost:3000');
}

export const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Origin',
    'X-Requested-With',
    'Content-Type',
    'Accept',
    'Authorization',
    'X-API-Key'
  ],
  exposedHeaders: ['X-RateLimit-Limit', 'X-RateLimit-Remaining', 'X-RateLimit-Reset']
};
```

## 🔍 Security Monitoring & Logging

### Security Event Logging
```typescript
import winston from 'winston';

export class SecurityLogger {
  private static logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json()
    ),
    transports: [
      new winston.transports.File({ filename: 'logs/security.log' }),
      new winston.transports.Console({
        format: winston.format.simple()
      })
    ]
  });

  static logSecurityEvent(event: {
    type: 'login_attempt' | 'failed_auth' | 'suspicious_activity' | 'file_upload' | 'api_abuse';
    userId?: string;
    ip: string;
    userAgent: string;
    details: any;
  }) {
    this.logger.info('Security Event', {
      ...event,
      timestamp: new Date().toISOString()
    });
  }

  static logFailedAuth(ip: string, userAgent: string, reason: string) {
    this.logSecurityEvent({
      type: 'failed_auth',
      ip,
      userAgent,
      details: { reason }
    });
  }

  static logSuspiciousActivity(userId: string, ip: string, userAgent: string, activity: string) {
    this.logSecurityEvent({
      type: 'suspicious_activity',
      userId,
      ip,
      userAgent,
      details: { activity }
    });
  }
}
```

## 🛡️ Application Security Configuration

### Express App Security Setup
```typescript
import express from 'express';
import helmet from 'helmet';
import { generalLimiter, authLimiter, uploadLimiter } from './middleware/rateLimit';
import { cspMiddleware, securityHeaders } from './middleware/security';
import { corsOptions } from './middleware/cors';

const app = express();

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false, // We handle CSP separately
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

app.use(cspMiddleware);
app.use(securityHeaders);
app.use(cors(corsOptions));

// Rate limiting
app.use(generalLimiter);
app.use('/auth', authLimiter);
app.use('/upload', uploadLimiter);

// Body parsing with size limits
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Trust proxy for rate limiting
app.set('trust proxy', 1);

// Routes with authentication
app.use('/api/auth', authRoutes);
app.use('/api/users', authenticateToken, userRoutes);
app.use('/api/games', gameRoutes);
app.use('/api/achievements', authenticateToken, achievementRoutes);
app.use('/api/clips', authenticateToken, clipRoutes);
app.use('/api/speedruns', authenticateToken, speedrunRoutes);

// Error handling
app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', error);
  
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request entity too large' });
  }
  
  res.status(500).json({ error: 'Internal server error' });
});

export default app;
```

## 🔒 OAuth Security

### Secure OAuth Implementation
```typescript
import passport from 'passport';
import { Strategy as SteamStrategy } from 'passport-steam';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';

export class OAuthService {
  static configureSteamStrategy() {
    passport.use(new SteamStrategy({
      returnURL: `${process.env.API_BASE_URL}/auth/steam/return`,
      realm: process.env.API_BASE_URL,
      apiKey: process.env.STEAM_API_KEY!
    }, async (identifier: string, profile: any, done: any) => {
      try {
        // Validate Steam profile
        if (!profile.id || !profile.displayName) {
          return done(new Error('Invalid Steam profile'));
        }

        // Find or create user
        let user = await prisma.user.findUnique({
          where: { steamId: profile.id }
        });

        if (!user) {
          user = await prisma.user.create({
            data: {
              username: await this.generateUniqueUsername(profile.displayName),
              steamId: profile.id,
              avatarData: {
                base: 'default',
                accessories: []
              },
              isVerified: true
            }
          });
        }

        // Update last login
        await prisma.user.update({
          where: { id: user.id },
          data: { lastLogin: new Date() }
        });

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }));
  }

  private static async generateUniqueUsername(baseUsername: string): Promise<string> {
    let username = baseUsername.replace(/[^a-zA-Z0-9_]/g, '');
    let counter = 1;
    let finalUsername = username;

    while (await prisma.user.findUnique({ where: { username: finalUsername } })) {
      finalUsername = `${username}${counter}`;
      counter++;
    }

    return finalUsername;
  }
}
```

## 📋 Security Checklist

### Pre-Launch Security Audit
- [ ] **Authentication**
  - [ ] Password hashing with bcrypt/Argon2
  - [ ] JWT token security (short expiry, secure secrets)
  - [ ] OAuth implementation security
  - [ ] Session management

- [ ] **Data Protection**
  - [ ] Environment variables for all secrets
  - [ ] Database connection security
  - [ ] API key management
  - [ ] User data privacy controls

- [ ] **Input Validation**
  - [ ] Request validation with Zod
  - [ ] XSS prevention with DOMPurify
  - [ ] SQL injection prevention with Prisma
  - [ ] File upload validation

- [ ] **Infrastructure**
  - [ ] HTTPS everywhere
  - [ ] Security headers
  - [ ] CORS configuration
  - [ ] Rate limiting
  - [ ] DDoS protection

- [ ] **Monitoring**
  - [ ] Security event logging
  - [ ] Error tracking
  - [ ] Performance monitoring
  - [ ] Audit trails

### Ongoing Security Measures
- [ ] Regular dependency updates
- [ ] Security vulnerability scanning
- [ ] Penetration testing
- [ ] User data audits
- [ ] Access control reviews
- [ ] Incident response plan 