import type { Request, Response } from "express";
import { Article } from "../../models/Article.js";

const createArticleHandler = async (req: Request, res: Response) => {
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
	} catch (error: unknown) {
		if (
			typeof error === "object" &&
			error !== null &&
			"code" in error &&
			error.code === 11000
		) {
			return res.status(409).json({
				message: "An article with this slug already exists",
			});
		}

		console.error(error);

		return res.status(500).json({
			message: "Failed to create article",
		});
	}
};

export default createArticleHandler;
