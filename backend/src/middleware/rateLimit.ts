import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import Redis from 'ioredis';
import { Request, Response } from 'express';

// Initialize Redis client
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

redis.on('error', (err) => {
  console.error('Redis connection error:', err);
});

redis.on('connect', () => {
  console.log('✅ Redis connected for rate limiting');
});

/**
 * Rate limiting middleware configuration
 * All rate limiting logic stays on backend
 */
export const rateLimitMiddleware = {
  // General rate limiting for all endpoints
  general: rateLimit({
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
    legacyHeaders: false,
    keyGenerator: (req: Request) => {
      // Use user ID if authenticated, otherwise use IP
      return (req as any).user?.userId || req.ip;
    }
  }),

  // Stricter rate limiting for authentication endpoints
  auth: rateLimit({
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
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false
  }),

  // Rate limiting for file uploads
  upload: rateLimit({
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
    keyGenerator: (req: Request) => {
      return (req as any).user?.userId || req.ip;
    },
    standardHeaders: true,
    legacyHeaders: false
  }),

  // Rate limiting for Steam API calls
  steam: rateLimit({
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
    keyGenerator: (req: Request) => {
      return (req as any).user?.userId || req.ip;
    },
    standardHeaders: true,
    legacyHeaders: false
  }),

  // Rate limiting for achievement submissions
  achievements: rateLimit({
    store: new RedisStore({
      client: redis,
      prefix: 'rate_limit:achievements'
    }),
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 20, // Limit each user to 20 achievement submissions per hour
    message: {
      error: 'Achievement submission limit exceeded, please try again later.',
      retryAfter: '1 hour'
    },
    keyGenerator: (req: Request) => {
      return (req as any).user?.userId || req.ip;
    },
    standardHeaders: true,
    legacyHeaders: false
  }),

  // Rate limiting for community posts
  community: rateLimit({
    store: new RedisStore({
      client: redis,
      prefix: 'rate_limit:community'
    }),
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each user to 5 community posts per 15 minutes
    message: {
      error: 'Posting limit exceeded, please try again later.',
      retryAfter: '15 minutes'
    },
    keyGenerator: (req: Request) => {
      return (req as any).user?.userId || req.ip;
    },
    standardHeaders: true,
    legacyHeaders: false
  }),

  // Rate limiting for search queries
  search: rateLimit({
    store: new RedisStore({
      client: redis,
      prefix: 'rate_limit:search'
    }),
    windowMs: 5 * 60 * 1000, // 5 minutes
    max: 30, // Limit each user to 30 search queries per 5 minutes
    message: {
      error: 'Search limit exceeded, please try again later.',
      retryAfter: '5 minutes'
    },
    keyGenerator: (req: Request) => {
      return (req as any).user?.userId || req.ip;
    },
    standardHeaders: true,
    legacyHeaders: false
  })
};

/**
 * Custom rate limiter for specific endpoints
 */
export const createCustomRateLimiter = (
  windowMs: number,
  max: number,
  prefix: string,
  message: string
) => {
  return rateLimit({
    store: new RedisStore({
      client: redis,
      prefix: `rate_limit:${prefix}`
    }),
    windowMs,
    max,
    message: {
      error: message,
      retryAfter: `${Math.ceil(windowMs / 60000)} minutes`
    },
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req: Request) => {
      return (req as any).user?.userId || req.ip;
    }
  });
};

/**
 * Rate limit bypass for trusted IPs (admin, monitoring)
 */
export const isTrustedIP = (ip: string): boolean => {
  const trustedIPs = process.env.TRUSTED_IPS?.split(',') || [];
  return trustedIPs.includes(ip);
};

/**
 * Rate limit middleware that bypasses trusted IPs
 */
export const trustedRateLimit = (limiter: any) => {
  return (req: Request, res: Response, next: any) => {
    if (isTrustedIP(req.ip)) {
      return next();
    }
    return limiter(req, res, next);
  };
}; 