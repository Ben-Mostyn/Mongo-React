import type { Request, Response } from "express";
import { Article } from "../../models/Article.js";

const getArticleBySlugHandler = async (req: Request, res: Response) => {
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

export default getArticleBySlugHandler;
