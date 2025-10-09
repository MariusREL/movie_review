import { Movie, Review } from "../models/index.js";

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
