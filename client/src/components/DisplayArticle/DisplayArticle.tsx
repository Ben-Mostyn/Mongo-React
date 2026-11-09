/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */
import type { ArticleType } from "../../types/ArticleTypes";
import DisplayArticleContent from "./DisplayArticleContent";
import "./displayArticle.css";

type DisplayArticleProps = {
	data: ArticleType;
};

const DisplayArticle = ({ data }: DisplayArticleProps) => {
	const {
		coverImage,
		title,
		excerpt,
		author,
		genre,
		content,
		publishedAt,
		tags,
	} = data;

	return (
		<article className="displayArticle">
			<header className="displayArticleHeader">
				{genre && <span className="displayArticleGenre">{genre}</span>}

				<h1 className="displayArticleTitle">{title}</h1>

				{excerpt && <p className="displayArticleExcerpt">{excerpt}</p>}

				<div className="displayArticleMeta">
					{author && <span>By {author}</span>}

					{publishedAt && (
						<time dateTime={new Date(publishedAt).toISOString()}>
							{new Date(publishedAt).toLocaleDateString("en-GB", {
								day: "numeric",
								month: "long",
								year: "numeric",
							})}
						</time>
					)}
				</div>
			</header>

			{coverImage?.url && (
				<div className="displayArticleCover">
					<img src={coverImage.url} alt={coverImage.alt || title} />
				</div>
			)}

			{content?.length > 0 && <DisplayArticleContent content={content} />}

			{tags && tags.length > 0 && (
				<footer className="displayArticleFooter">
					<div className="displayArticleTags">
						{tags.map((tag, index) => (
							<span key={`${tag}-${index}`} className="articleTag">
								{tag}
							</span>
						))}
					</div>
				</footer>
			)}
		</article>
	);
};

export default DisplayArticle;
