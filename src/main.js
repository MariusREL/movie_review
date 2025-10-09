import express from "express";
import database from "../database.js";
import Movie from "./models/movie.js";
import Review from "./models/Review.js";

Movie.hasMany(Review, {
  foreignKey: "movieId",
  as: "reviews",
  onDelete: "Cascade",
});

Review.belongsTo(Movie, {
  foreignKey: "movieId",
  as: "movie",
});

database.sync({ alter: false });
Movie.sync();
Review.sync();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.get("/test", async (req, res) => {
  const movies = await database.query("SELECT * FROM movie");
  res.status(200).json(movies);
});

// app.use('/movies', moviesRouter)

export default app;
