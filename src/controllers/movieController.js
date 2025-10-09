import { Movie, Review } from "../models/index.js";

// Get all movies
// endpoint: GET /movies
export const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.findAll({
      include: [
        {
          model: Review,
          as: "reviews",
          attributes: [
            "id",
            "reviewAuthor",
            "reviewText",
            "rating",
            "createdAt",
          ],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
    res.status(200).json({
      success: true,
      count: movies.length,
      data: movies,
    });
  } catch (err) {
    console.error("error in getAllmovies", err);
    res.status(500).json({
      success: false,
      message: "failed to fetch movies",
      err: err.message,
    });
  }
};

// Get single movie
// Endpoint: GET /movies/:id

export const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findByPk(id, {
      include: [
        {
          model: Review,
          as: "reviews",
          attributes: [
            "id",
            "reviewAuthor",
            "reviewText",
            "rating",
            "createdAt",
          ],
        },
      ],
    });
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: `movie with id ${id} doesn't exist`,
      });
    }
    res.status(200).json({
      success: true,
      data: movie,
    });
  } catch (err) {
    console.error("error in getMoviebyID", err);
    res.status(500).json({
      success: false,
      message: "Failed to get movie",
      error: err.message,
    });
  }
};
