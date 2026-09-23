import type { Request, Response } from "express";
import { Article } from "../../models/Article.js";

const getRecentArticlesHandler = async (req: Request, res: Response) => {
	try {
		const recentArticles = await Article.find({ status: "published" })
			.sort({ publishedAt: -1 })
			.limit(4);

		if (!recentArticles) {
			return res
				.status(400)
				.json({ message: "No recent Articles have been found" });
		}

		res.status(200).json(recentArticles);
	} catch (error) {
		res.status(500).json({ message: "error fetching recent articles" });
	}
};

export default getRecentArticlesHandler;
