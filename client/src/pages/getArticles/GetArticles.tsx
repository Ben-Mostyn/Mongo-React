import { useState } from "react";

const url = "http://localhost:5001";

type STATUS = "draft" | "published";

type COVER_IMAGE = {
	url?: string | null;
	alt?: string | null;
};

type IMAGE = {
	url?: string | null;
	alt?: string | null;
	caption?: string | null;
};

type ContentType = {
	type: string | null;
	text?: string | null;
	level?: number | null;
	url?: string | null;
	alt?: string | null;
	caption?: string | null;
	images?: IMAGE[] | null;
	items?: string[] | null;
	source?: string | null;
};

type Article = {
	title: string;
	author?: string | null;
	slug: string;
	excerpt?: string | null;
	status?: STATUS | null;
	coverImage?: COVER_IMAGE | null;
	tags?: string[] | null;
	content: ContentType[];
	publishedAt?: Date | null;
};

const fetchArticles = async (): Promise<Article[]> => {
	try {
		const response = await fetch(`${url}/api/articles`);

		if (!response.ok) {
			throw new Error("error getting response when getting all articles");
		}

		const result = await response.json();

		return result;
	} catch (error) {
		if (error instanceof Error) {
			throw new Error(error.message, { cause: error });
		}

		throw new Error("Error fetching articles", { cause: error });
	}
};

export const GetArticles = () => {
	const [articles, setArticles] = useState<Article[]>([]);

	const handleClick = async () => {
		const result = await fetchArticles();

		console.log(result);

		setArticles(result);
	};

	return articles?.length ? (
		<div>
			{articles.map((article) => (
				<p key={article.title}>{article.title}</p>
			))}
		</div>
	) : (
		<div>
			<button type="button" onClick={handleClick}>
				Fetch Articles
			</button>
			<h2>No articles</h2>
		</div>
	);
};
