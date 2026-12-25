import mongoose from "mongoose";

const globalForDb = globalThis as unknown as {
  mongoosePromise?: Promise<typeof mongoose>;
};

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing. Add it to .env.local");
  }

  if (!globalForDb.mongoosePromise) {
    globalForDb.mongoosePromise = mongoose.connect(uri).catch((err) => {
      globalForDb.mongoosePromise = undefined;
      throw err;
    });
  }

  return await globalForDb.mongoosePromise;
}
