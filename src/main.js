import express from "express";
import movieRoutes from "./routes/movieRoutes.js";

const app = express();

app.use(express.json());

app.use("/movies", movieRoutes);

app.get("/test", (req, res) => {
  res.json({ message: "Test endpoint works!" });
});

export default app;
