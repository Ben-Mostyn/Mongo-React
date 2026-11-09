import { model, Schema } from "mongoose";
import type { ArticleType } from "../types/types.js";

const ArticleSchema = new Schema<ArticleType>(
	{
		title: {
			type: String,
			required: true,
		},

		author: {
			type: String,
		},

		slug: {
			type: String,
			required: true,
			unique: true,
		},

		genre: {
			type: String,
		},

		// Short summary of the article/ also a preview type thing
		excerpt: String,

		// draft will be used so i can see it live before publishing it.
		// Front end needs logic here to only display if its published
		status: {
			type: String,
			enum: ["draft", "published"],
			default: "draft",
		},

		// Main article image
		coverImage: {
			url: String,
			alt: String,
		},

		// Labels
		tags: [String],

		// This is the main content of the article. Allows me to make every article unique in terms of presentation
		content: [
			{
				type: {
					type: String,
					enum: ["paragraph", "heading", "image", "quote", "list"],
					required: true,
				},

				text: String,
				level: Number,

				url: String,
				alt: String,
				caption: String,

				images: [
					{
						url: String,
						alt: String,
						caption: String,
					},
				],

				items: [String],
				source: String,
			},
		],

		publishedAt: Date,
	},
	{ timestamps: true },
);

export const Article = model<ArticleType>("Article", ArticleSchema);
