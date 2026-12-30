import "dotenv/config";
import app from "./app.js";
import connectDB from "./db.js";
import env from "./utils/envConfig.js";

const PORT = env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();

    console.log("DB CONNECTED");

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
