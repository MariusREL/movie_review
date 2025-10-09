import express from "express";
import {
  createReview,
  getReviewsByMovieId,
} from "../controllers/reviewController.js";

const router = express.Router({ mergeParams: true });

router.post("/", createReview);

router.get("/", getReviewsByMovieId);

export default router;
