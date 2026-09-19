import type { Request, Response } from "express";
import { Article } from "../../models/Article.js";

const deleteArticleByIdHandler = async (req: Request, res: Response) => {
	try {
		const articleId = req.params.id;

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

export default deleteArticleByIdHandler;
