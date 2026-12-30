import mongoose from "mongoose";
import env from "./utils/envConfig.js";

// 1) Assign mongoose connection type to globalthis variable
/*
 * To avoid connecting to DB in each instance vercel made to our backend
 * NOTE: We can use module caching but globalthis is safeguard here.
 */

const globalWithMogoose = globalThis as typeof globalThis & {
  mongoose?: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
};

const cached = (globalWithMogoose.mongoose ??= {
  conn: null,
  promise: null,
});

// 2) Connection function
const { DATABASE, DATABASE_USERNAME, DATABASE_PASSWORD } = env;

const DBURI = DATABASE.replace("<USERNAME>", DATABASE_USERNAME).replace(
  "<PASSWORD>",
  DATABASE_PASSWORD,
);

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(DBURI);
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (err) {
    cached.promise = null;
    throw err;
  }
}

export default connectDB;
