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

// Create new movie
// endpoint: POST /movies

export const createMovie = async (req, res) => {
  try {
    const { title, director, releaseYear, genre } = req.body;

    if (!title || !director || !releaseYear || !genre) {
      return res.status(400).json({
        success: false,
        message: "All fields are required: title, director, releaseYear, genre",
      });
    }
    if (isNaN(releaseYear)) {
      return res.status(400).json({
        success: false,
        message: "releaseYear must be a valid number",
      });
    }
    const movie = await Movie.create({
      title,
      director,
      releaseYear: parseInt(releaseYear),
      genre,
    });
    res.status(201).json({
      success: true,
      message: "Movie created successfulyl",
      data: movie,
    });
  } catch (err) {
    console.log("error created in createmovie", err);
    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        message: "validation error",
        errors: err.errors.map((e) => e.message),
      });
    }
    res.status(500).json({
      success: false,
      message: "movie creation failed",
      error: err.message,
    });
  }
};

// update movie
// Endpoint: PUT /movies/:id

export const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, director, releaseYear, genre } = req.body;
    const movie = await Movie.findByPk(id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: `movie with id ${id} was not found.`,
      });
    }
    await movie.update({
      ...(title && { title }),
      ...(director && { director }),
      ...(releaseYear && { releaseYear: parseInt(releaseYear) }),
      ...(genre && { genre }),
    });
    const updatedMovie = await Movie.findByPk(id, {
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
    res.status(200).json({
      success: true,
      message: "movie updated successfully",
      data: updatedMovie,
    });
  } catch (error) {
    console.error("Error in updateMovie:", error);

    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors.map((e) => e.message),
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update movie",
      error: error.message,
    });
  }
};
