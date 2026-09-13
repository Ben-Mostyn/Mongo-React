import type { Request, Response } from "express";
import { Article } from "../models/Article.js";

export const getAllArticles = async (_: Request, res: Response) => {
	try {
		const articles = await Article.find();
		if (articles.length === 0) {
			return res
				.status(404)
				.json({ message: "there are no articles in the DB" });
		}

		res.status(200).json(articles);
	} catch (_error) {
		res.status(500).json({ message: "failed to get all articles" });
	}
};

export const getArticleBySlug = async (req: Request, res: Response) => {
	try {
		const slug = req.params.slug;

		if (!slug) {
			return res
				.status(400)
				.json({ message: "No slug available in the request" });
		}

		const article = await Article.findOne({ slug });

		if (!article) {
			return res
				.status(404)
				.json({ message: `no article found with the slug: ${slug}` });
		}

		res.status(200).json(article);
	} catch (_error) {
		res.status(500).json({ message: "failed to get article" });
	}
};

export const createArticle = async (req: Request, res: Response) => {
	try {
		if (!req.body.title) {
			return res
				.status(400)
				.json({ message: "Title is missing but is required for creation" });
		}

		if (!req.body.slug) {
			return res
				.status(400)
				.json({ message: "Slug is missing but is required for creation" });
		}

		if (
			!req.body.content ||
			!Array.isArray(req.body.content) ||
			req.body.content.length === 0
		) {
			return res
				.status(400)
				.json({ message: "content is missing but is required for creation" });
		}

		const article = await Article.create({
			...req.body,
			publishedAt: req.body.status === "published" ? new Date() : null,
		});
		res.status(201).json(article);
	} catch (_error) {
		res.status(500).json({ message: "failed to create article" });
	}
};

export const updateArticleById = async (req: Request, res: Response) => {
	try {
		const id = req.params.id;
		if (!id) {
			return res.status(400).json({ message: "No id found in request" });
		}

		const updateData = { ...req.body };

		if (req.body.status === "published") {
			updateData.publishedAt = new Date();
		}

		if (req.body.status === "draft") {
			updateData.publishedAt = null;
		}

		const article = await Article.findByIdAndUpdate(id, updateData, {
			new: true,
			runValidators: true,
		});

		if (!article) {
			return res
				.status(404)
				.json({ message: "could not find the article to update" });
		}

		res.status(200).json(article);
	} catch (error) {
		res.status(500).json({ message: "Failed to update article", error });
	}
};

export const deleteArticleById = async (req: Request, res: Response) => {
	try {
		const articleId = req.body.id;

		if (!articleId) {
			return res
				.status(404)
				.json({ message: "No id found for the deletion of requested article" });
		}

		await Article.findByIdAndDelete(articleId);

		res.status(200).json({ message: "article deleted successfully" });
	} catch (error) {
		res
			.status(500)
			.json({ message: "error when attempting to delete article", error });
	}
};
