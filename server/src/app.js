const path = require('path');
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load local server/.env when app.js is launched directly (e.g., vercel dev) without overwriting runtime env vars.
dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true });

const env = require('./config/env');
const connectDB = require('./config/db');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const { sanitizeInput, globalLimiter } = require('./middleware/securityMiddleware');

const app = express();

const allowedEnvOrigins = env.clientUrl
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const isAllowedCorsOrigin = (req, requestOrigin) => {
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

let dbConnectionPromise = null;

// Lazily establish and cache MongoDB connectivity when app.js serves as the serverless entrypoint.
const ensureDatabaseConnection = async (req, res, next) => {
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
    verify: (req, res, buf) => {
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

module.exports = app;
