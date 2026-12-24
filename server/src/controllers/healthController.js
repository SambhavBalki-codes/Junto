import mongoose from "mongoose";

export function getHealth(_request, response) {
  const databaseConnected = mongoose.connection.readyState === 1;

  return response.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? "ok" : "degraded",
    database: {
      connected: databaseConnected,
    },
  });
}
