export interface AuthTokenPayload {
  id: string;
  role: 'customer' | 'admin';
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthTokenPayload;
      rawBody?: Buffer;
    }
  }
}
