import path from 'path';
import { fileURLToPath } from 'url';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load local server/.env when app.js is launched directly (e.g., vercel dev) without overwriting runtime env vars.
dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true });

import env from './config/env.js';
import connectDB from './config/db.js';
import routes from './routes/index.js';
import errorHandler from './middleware/errorHandler.js';
import { sanitizeInput, globalLimiter } from './middleware/securityMiddleware.js';

const app: Express = express();

const allowedEnvOrigins = env.clientUrl
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const isAllowedCorsOrigin = (req: Request, requestOrigin?: string): boolean => {
  if (!requestOrigin) return true;
  if (allowedEnvOrigins.includes(requestOrigin)) return true;

  const forwardedHost = req.headers['x-forwarded-host'];
  const rawHost = Array.isArray(forwardedHost)
    ? forwardedHost[0]
    : forwardedHost || req.headers.host || '';
  const host = rawHost.split(',')[0].trim();

  const forwardedProto = req.headers['x-forwarded-proto'];
  const rawProto = Array.isArray(forwardedProto)
    ? forwardedProto[0]
    : forwardedProto || req.protocol || 'https';
  const proto = rawProto.split(',')[0].trim();

  return Boolean(host && requestOrigin === `${proto}://${host}`);
};

let dbConnectionPromise: Promise<unknown> | null = null;

// Lazily establish and cache MongoDB connectivity when app.js serves as the serverless entrypoint.
const ensureDatabaseConnection = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  if (req.path === '/health' || mongoose.connection.readyState === 1 || !process.env.MONGODB_URI) {
    return next();
  }

  try {
    if (!dbConnectionPromise) {
      dbConnectionPromise = connectDB().catch((error) => {
        dbConnectionPromise = null;
        throw error;
      });
    }
    await dbConnectionPromise;
    return next();
  } catch (error) {
    return next(error);
  }
};

app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(helmet());
app.use(
  cors((req, callback) => {
    callback(null, {
      origin: isAllowedCorsOrigin(req, req.headers.origin),
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    });
  })
);
app.use(
  express.json({
    limit: '100kb',
    verify: (req: Request, _res, buf) => {
      req.rawBody = buf;
    },
  })
);
app.use(express.urlencoded({ extended: true, limit: '100kb' }));
app.use(cookieParser());
app.use(sanitizeInput);

app.use('/api', ensureDatabaseConnection);
app.use('/api', globalLimiter, routes);

app.use(errorHandler);

export default app;
