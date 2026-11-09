import { useEffect, useState } from "react";
import "./getArticles.css";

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

	useEffect(() => {
		const fetchArticlesWrapper = async () => {
			const result = await fetchArticles();
			setArticles(result);
		};

		fetchArticlesWrapper();
	}, []);

	return (
		<section className="articlesSection">
			<div className="articlesSectionHeader">
				<h2>Latest Articles</h2>
				<p>News, reviews and opinions from the world of gaming.</p>
			</div>

			{articles.length > 0 ? (
				<div className="articlesGrid">
					{articles.map((article) => (
						<article className="articleCard" key={article.slug}>
							{article.coverImage?.url && (
								<div className="articleCardImage">
									<img
										src={article.coverImage.url}
										alt={article.coverImage.alt || article.title}
										loading="lazy"
									/>
								</div>
							)}

							<div className="articleCardBody">
								{article.publishedAt && (
									<time className="articleCardDate">
										{new Date(article.publishedAt).toLocaleDateString("en-GB", {
											day: "numeric",
											month: "short",
											year: "numeric",
										})}
									</time>
								)}

								<h3 className="articleCardTitle">{article.title}</h3>

								{article.excerpt && (
									<p className="articleCardExcerpt">{article.excerpt}</p>
								)}

								<a
									href={`/articles/${article.slug}`}
									className="articleCardLink"
								>
									Read Article <span aria-hidden="true">→</span>
								</a>
							</div>
						</article>
					))}
				</div>
			) : (
				<div className="articlesEmpty">
					<h3>No articles available</h3>
					<p>Check back soon for new content.</p>
				</div>
			)}
		</section>
	);
};
