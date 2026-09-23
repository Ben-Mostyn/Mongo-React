import express from "express";
import {
	createArticle,
	deleteArticleById,
	getAllArticles,
	getArticleBySlug,
	getRecentArticles,
	updateArticleById,
} from "../controllers/articleController.js";

const articleRouter = express.Router();

articleRouter.get("/", getAllArticles);

//fetch recent articles
articleRouter.get("/recent", getRecentArticles);

// get one by slug
articleRouter.get("/:slug", getArticleBySlug);

// update one
articleRouter.patch("/:id", updateArticleById);

// delete one
articleRouter.delete("/:id", deleteArticleById);

// create one
articleRouter.post("/", createArticle);

export default articleRouter;
