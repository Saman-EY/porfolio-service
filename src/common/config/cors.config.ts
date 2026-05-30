// src/common/config/cors.config.ts
import cors from "cors";

const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",") ?? [];

export const corsConfig = cors({
  origin: (origin, callback) => {
    // allow Postman / server-to-server
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      const error = Object.assign(new Error("Not allowed by CORS"), {
        status: 403,
      });
      callback(error);
    }
  },
  methods: ["GET", "POST"],
  // credentials: true  ← remove, not needed without cookies/auth
});
