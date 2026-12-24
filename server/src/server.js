import "dotenv/config";
import { createApp } from "./app.js";
import { connectToDatabase } from "./config/database.js";

const port = Number(process.env.PORT) || 5000;
const app = createApp();

app.listen(port, () => {
  console.log(`Junto server listening on port ${port}`);
});

connectToDatabase().catch((error) => {
  if (error.code === "MONGODB_URI_MISSING") {
    console.error(error.message);
    return;
  }

  console.error(
    "MongoDB Atlas connection failed. Verify MONGODB_URI, Atlas credentials, cluster status, and network access.",
  );
});
