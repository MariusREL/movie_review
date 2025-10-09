import express from "express";
import {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
} from "../controllers/movieController.js";
import reviewRoutes from "./reviewRoutes.js";

const router = express.Router();

router.get("/", getAllMovies);
router.get("/:id", getMovieById);
router.post("/", createMovie);
router.put("/:id", updateMovie);

router.use("/:id/reviews", reviewRoutes);

export default router;
