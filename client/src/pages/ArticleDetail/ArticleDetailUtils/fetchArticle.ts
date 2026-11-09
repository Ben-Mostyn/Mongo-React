import type { ArticleType } from "../../../types/ArticleTypes";

export const fetchArticle = async (
	slug: string | undefined,
): Promise<ArticleType> => {
	if (!slug) {
		throw new Error("There was no article slug found when making the request");
	}
	const response = await fetch(`http://localhost:5001/api/articles/${slug}`);

	if (!response.ok) {
		throw new Error("Failed to fetch article with slug");
	}

	const result = await response.json();

	return result;
};
