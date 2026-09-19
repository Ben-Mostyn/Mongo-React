import type { Response } from "express";
import { Article } from "../../models/Article.js";

const getAllArticlesHandler = async (res: Response) => {
	try {
		const articles = await Article.find();
		if (articles.length === 0) {
			return res.status(404).json({ message: "No articles exist" });
		}

		res.status(200).json(articles);
	} catch (_error) {
		res.status(500).json({ message: "failed to get all articles" });
	}
};

export default getAllArticlesHandler;
