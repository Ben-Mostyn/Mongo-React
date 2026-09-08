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

		excerpt: String,

		status: {
			type: String,
			enum: ["draft", "published"],
			default: "draft",
		},

		coverImage: {
			url: String,
			alt: String,
		},

		tags: [String],

		content: [
			{
				type: {
					type: String,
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
