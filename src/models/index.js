import Movie from "./Movie.js";
import Review from "./Review.js";

Movie.hasMany(Review, {
  foreignKey: "movieId",
  as: "reviews",
  onDelete: "Cascade",
});

Review.belongsTo(Movie, {
  foreignKey: "movieId",
  as: "movie",
});

const syncDatabase = async () => {
  try {
    await Movie.sync({ alter: true });
    await Review.sync({ alter: true });
    console.log("Database synced successfully");
  } catch (err) {
    console.error("error syncing database", err);
  }
};

export { Movie, Review, syncDatabase };
