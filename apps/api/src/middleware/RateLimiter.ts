/**
 * Rate limiting middleware for API protection
 */

import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';
import { ReadCredential } from '../utils/Credential';
import { ERRORS } from '../utils/Errors';

interface RateLimitStore {
  [key: string]: {
    count: number;
    resetTime: number;
  };
}

interface RateLimitOptions {
  name: string;
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Max requests per window
  keyGenerator?: (req: Request) => string; // Custom key generator
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
}

const store: RateLimitStore = {};

// Clean up expired entries periodically
setInterval(() => {
  const now = Date.now();
  for (const key of Object.keys(store)) {
    if (store[key].resetTime < now) {
      delete store[key];
    }
  }
}, 60000); // Clean every minute

/**
 * Create a rate limiter middleware
 */
export function RateLimiter(options: RateLimitOptions) {
  const {
    name,
    windowMs,
    maxRequests,
    keyGenerator = (req: Request) => req.ip || 'unknown',
  } = options;

  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${name}:${keyGenerator(req)}`;
    const now = Date.now();

    // Initialize or reset if window expired
    if (!store[key] || store[key].resetTime < now) {
      store[key] = {
        count: 0,
        resetTime: now + windowMs,
      };
    }

    store[key].count++;

    // Set rate limit headers
    const remaining = Math.max(0, maxRequests - store[key].count);
    const resetTime = Math.ceil(store[key].resetTime / 1000);

    res.setHeader('X-RateLimit-Limit', maxRequests);
    res.setHeader('X-RateLimit-Remaining', remaining);
    res.setHeader('X-RateLimit-Reset', resetTime);

    // Check if rate limited
    if (store[key].count > maxRequests) {
      res.setHeader(
        'Retry-After',
        Math.ceil((store[key].resetTime - now) / 1000)
      );
      throw AppError.From(ERRORS.RATE_LIMITED);
    }

    next();
  };
}

/**
 * Pre-configured rate limiters for different use cases
 */
export const RateLimiters = {
  // Standard API rate limit: 5000 requests per 15 minutes
  standard: RateLimiter({
    name: 'standard',
    windowMs: 15 * 60 * 1000,
    maxRequests: 5000,
  }),

  // Strict rate limit for sensitive operations: 100 requests per minute
  strict: RateLimiter({
    name: 'strict',
    windowMs: 60 * 1000,
    maxRequests: 100,
  }),

  // Auth rate limit: 100 attempts per 15 minutes
  auth: RateLimiter({
    name: 'auth',
    windowMs: 15 * 60 * 1000,
    maxRequests: 100,
  }),

  // Promotion codes a buyer enters: 100 per 15 minutes
  promotionCodes: RateLimiter({
    name: 'promotionCodes',
    windowMs: 15 * 60 * 1000,
    maxRequests: 100,
  }),

  // Rate limit by API key instead of IP
  byApiKey: RateLimiter({
    name: 'byApiKey',
    windowMs: 15 * 60 * 1000,
    maxRequests: 10000,
    keyGenerator: (req: Request) => {
      const credential = ReadCredential(req);
      return (
        (credential?.type === 'api_key' && credential.token) ||
        req.ip ||
        'unknown'
      );
    },
  }),
};
