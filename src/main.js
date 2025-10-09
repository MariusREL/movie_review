import express from "express";
import database from "../database.js";

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: false }));

app.get("/test", (req, res) => {
  res.json({ message: "test endpoints works" });
});

// app.use('/movies', moviesRouter)

export default app;
