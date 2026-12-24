import mongoose from "mongoose";

export async function connectToDatabase(uri = process.env.MONGODB_URI) {
  if (!uri?.trim()) {
    const error = new Error(
      "MongoDB Atlas URI is missing. Set MONGODB_URI in server/.env.",
    );
    error.code = "MONGODB_URI_MISSING";
    throw error;
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}
