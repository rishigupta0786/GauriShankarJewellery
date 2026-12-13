import mongoose from "mongoose";

// Reuse one connection across hot-reloads / serverless invocations.
const cached = (globalThis._mongoose ??= { conn: null, promise: null });

export default async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Add it to .env.local (local) or Vercel Environment Variables (production)."
    );
  }
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(uri).catch((err) => {
      cached.promise = null; // allow retry on next request
      throw err;
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}
