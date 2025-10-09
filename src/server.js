import app from "./main.js";
import { syncDatabase } from "./models/index.js";

const PORT = 3000;

const startServer = async () => {
  await syncDatabase();
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
};
startServer();
