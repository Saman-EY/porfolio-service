// src/common/config/rateLimit.config.ts
import rateLimit from "express-rate-limit";
import type { Request } from "express";

const getClientIp = (req: Request): string => {
  const xff = req.headers["x-forwarded-for"];
  if (xff) {
    const ip = Array.isArray(xff) ? xff[0] : xff.split(",")[0];
    return ip!.trim();
  }

  const cfIp = req.headers["cf-connecting-ip"];
  if (cfIp) return Array.isArray(cfIp) ? cfIp[0]! : cfIp;

  const trueIp = req.headers["true-client-ip"];
  if (trueIp) return Array.isArray(trueIp) ? trueIp[0]! : trueIp;

  return req.ip ?? "unknown";
};

export const rateLimiter = rateLimit({
  windowMs: 40 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: getClientIp,
  message: {
    message: "Too many requests, wait 40 seconds and try again.",
  },
});
