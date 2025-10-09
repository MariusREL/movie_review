import { Movie, Review } from "../models/index.js";

export const createReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { reviewAuthor, reviewText, rating } = req.body;

    if (!reviewAuthor || !reviewText || !rating) {
      return res.status(400).json({
        success: false,
        message: "all fields are required",
      });
    }
    if (isNaN(rating)) {
      return res.status(400).json({
        success: false,
        message: "rating must be a valid numero",
      });
    }
    const numericRating = parseInt(rating);
    if (numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        success: false,
        message: "rating must between 1-5",
      });
    }
    const movie = await Movie.findByPk(id);
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: `movie with id ${id} is not in existence`,
      });
    }
    if (reviewText.length < 10) {
      return res.status(400).json({
        success: false,
        message: "Review text must be at least 10 characters long",
      });
    }
    if (reviewText.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Review text must not exceed 2000 characters",
      });
    }
    const review = await Review.create({
      movieId: id,
      reviewAuthor,
      reviewText,
      rating: numericRating,
    });
    res.status(201).json({
      success: true,
      message: "REVIEW CREATED WOO",
      data: review,
    });
  } catch (err) {
    console.error("error in createreview", err);
    if (error.name === "SequelizeValidationError") {
      // Model-level validation failed (e.g., rating out of range in model)
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors.map((e) => e.message),
      });
    }
    if (error.name === "SequelizeForeignKeyConstraintError") {
      return res.status(400).json({
        success: false,
        message: "Invalid movie ID",
      });
    }
    res.status(500).json({
      success: false,
      message: "failed to create review, try something different buddy",
      error: err.message,
    });
  }
};

export const getReviewsByMovieId = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await Movie.findByPk(id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: `Movie with id ${id} not found`,
      });
    }

    const reviews = await Review.findAll({
      where: {
        movieId: id,
      },

      attributes: ["id", "reviewAuthor", "reviewText", "rating", "createdAt"],

      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      success: true,
      movie: {
        id: movie.id,
        title: movie.title,
      },

      count: reviews.length,

      data: reviews,
    });
  } catch (error) {
    console.error("Error in getReviewsByMovieId:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch reviews",
      error: error.message,
    });
  }
};
