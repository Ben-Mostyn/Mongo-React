import type { NavigateFunction } from "react-router";
import type { ArticleType } from "../../types/ArticleTypes";
import Button from "../Button/Button";
import "./recentArticles.css";

export const recentArticlesMap = (
	data: ArticleType[],
	navigate: NavigateFunction,
) => {
	if (!data?.length) {
		return <h3>No recent articles exist</h3>;
	}

	return (
		<div className="recentArticles">
			{data.map((article) => (
				<div key={`${article.title}-article`} className="article">
					<img src={article.coverImage?.url || ""} alt="" />
					<div className="recentArticleText">
						<span>{article.genre}</span>
						<h4>{article.title}</h4>
						<p>{article.excerpt}</p>
					</div>

					<div className="articleFooter">
						<span>
							{article.publishedAt
								? new Date(article.publishedAt).toLocaleDateString("en-GB", {
										day: "numeric",
										month: "short",
										year: "numeric",
									})
								: ""}
						</span>

						<Button
							text="Read more"
							onClick={() => navigate(`/articles/${article.slug}`)}
							className="readMoreBtn"
						/>
					</div>
				</div>
			))}
		</div>
	);
};
