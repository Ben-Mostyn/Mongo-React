import Button from "../Button/Button";

export type ArticlesType = {
	image: string;
	genre: string;
	title: string;
	description: string;
	readEstimation: string;
	date: string;
};

export const recentArticlesMap = (
	data: ArticlesType[],
	handleClick: React.MouseEventHandler<HTMLButtonElement>,
) => {
	if (!data?.length) {
		return <h3>No recent articles exist</h3>;
	}

	return (
		<div className="recentArticles">
			{data.map((article) => (
				<div key={`${article.title}-article`} className="article">
					<img src={article.image} alt="" />
					<div className="recentArticleText">
						<span>{article.genre}</span>
						<h4>{article.title}</h4>
						<p>{article.description}</p>
					</div>

					<div className="articleFooter">
						<span>{article.readEstimation}</span>
						<span>{article.date}</span>

						<Button
							text="Read more"
							onClick={handleClick}
							className="readMoreBtn"
						/>
					</div>
				</div>
			))}
		</div>
	);
};
