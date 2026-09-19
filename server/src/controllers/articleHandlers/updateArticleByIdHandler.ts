import type { Request, Response } from "express";
import { Article } from "../../models/Article.js";

const allowedFields = [
	"title",
	"author",
	"slug",
	"excerpt",
	"status",
	"coverImage",
	"tags",
	"content",
];

const updateArticleByIdHandler = async (req: Request, res: Response) => {
	try {
		const updateFields = Object.keys(req.body);

		const invalidFields = updateFields.filter(
			(field) => !allowedFields.includes(field),
		);

		if (invalidFields.length > 0) {
			return res.status(400).json({
				message: `Invalid update field(s): ${invalidFields.join(", ")}`,
			});
		}

		const id = req.params.id;
		if (!id) {
			return res.status(400).json({ message: "No id found in request" });
		}

		const existingArticle = await Article.findById(id);

		if (!existingArticle) {
			return res
				.status(404)
				.json({ message: "No article found to be updated" });
		}

		const updateData = { ...req.body };

		if (
			updateData.status === "published" &&
			existingArticle.status !== "published"
		) {
			updateData.publishedAt = new Date();
		}

		if (updateData.status === "draft") {
			updateData.publishedAt = null;
		}

		const article = await Article.findByIdAndUpdate(id, updateData, {
			new: true,
			runValidators: true,
		});

		res.status(200).json(article);
	} catch (error) {
		res.status(500).json({ message: "Failed to update article", error });
	}
};

export default updateArticleByIdHandler;
