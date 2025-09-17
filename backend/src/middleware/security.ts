import { Request, Response, NextFunction } from 'express';

/**
 * Comprehensive security middleware
 * Ensures all sensitive data stays on backend
 */
export const securityMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Content Security Policy - Strict rules to prevent XSS
  const cspDirectives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https: blob:",
    "media-src 'self' https:",
    "connect-src 'self' https://api.playlog.com https://api.steampowered.com https://api.speedrun.com",
    "frame-src 'self' https://www.youtube.com https://player.vimeo.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests"
  ];

  res.setHeader('Content-Security-Policy', cspDirectives.join('; '));

  // Security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  
  // Prevent caching of sensitive endpoints
  if (req.path.startsWith('/api/auth') || req.path.startsWith('/api/users')) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }

  // Remove server information
  res.removeHeader('X-Powered-By');

  next();
};

/**
 * Sanitize response data to prevent sensitive information leakage
 */
export const sanitizeResponse = (data: any): any => {
  if (!data) return data;

  // Remove sensitive fields from user objects
  if (typeof data === 'object') {
    const sanitized = { ...data };
    
    // Remove sensitive user fields
    if (sanitized.email) delete sanitized.email;
    if (sanitized.passwordHash) delete sanitized.passwordHash;
    if (sanitized.steamId) delete sanitized.steamId;
    if (sanitized.refreshToken) delete sanitized.refreshToken;
    if (sanitized.role) delete sanitized.role;
    if (sanitized.isVerified !== undefined) delete sanitized.isVerified;
    
    // Recursively sanitize nested objects
    for (const key in sanitized) {
      if (typeof sanitized[key] === 'object' && sanitized[key] !== null) {
        sanitized[key] = sanitizeResponse(sanitized[key]);
      }
    }
    
    return sanitized;
  }

  return data;
};

/**
 * Middleware to sanitize all responses
 */
export const responseSanitizer = (req: Request, res: Response, next: NextFunction) => {
  const originalJson = res.json;
  
  res.json = function(data: any) {
    const sanitizedData = sanitizeResponse(data);
    return originalJson.call(this, sanitizedData);
  };
  
  next();
};

/**
 * Validate and sanitize request headers
 */
export const headerValidation = (req: Request, res: Response, next: NextFunction) => {
  // Check for suspicious headers
  const suspiciousHeaders = [
    'x-forwarded-for',
    'x-real-ip',
    'x-forwarded-proto',
    'x-forwarded-host'
  ];

  for (const header of suspiciousHeaders) {
    if (req.headers[header]) {
      // Log suspicious header usage
      console.warn(`Suspicious header detected: ${header}`, {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        timestamp: new Date().toISOString()
      });
    }
  }

  next();
};

/**
 * Prevent information disclosure in error messages
 */
export const errorSanitizer = (error: any): any => {
  // Remove sensitive information from errors
  const sanitizedError = {
    message: 'An error occurred',
    code: error.code || 'INTERNAL_ERROR'
  };

  // Only include detailed error info in development
  if (process.env.NODE_ENV === 'development') {
    sanitizedError.message = error.message;
    sanitizedError.stack = error.stack;
  }

  return sanitizedError;
}; 