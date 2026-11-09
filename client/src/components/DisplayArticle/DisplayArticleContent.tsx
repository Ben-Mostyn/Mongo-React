/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */
import type { ArticleContentType } from "../../types/ArticleTypes";
import ImageCarousel from "../ImageCarousel/ImageCarousel";

type ContentProps = {
	content: ArticleContentType[];
};

const DisplayArticleContent = ({ content }: ContentProps) => {
	return (
		<div className="displayArticleContent">
			{content.map((details, index) => {
				switch (details.type) {
					case "paragraph":
						return details.text ? (
							<p className="articleParagraph" key={index}>
								{details.text}
							</p>
						) : null;

					case "heading": {
						const className = "articleHeading";

						switch (details.level) {
							case 3:
								return (
									<h3 className={className} key={index}>
										{details.text}
									</h3>
								);
							case 4:
								return (
									<h4 className={className} key={index}>
										{details.text}
									</h4>
								);
							case 5:
								return (
									<h5 className={className} key={index}>
										{details.text}
									</h5>
								);
							case 6:
								return (
									<h6 className={className} key={index}>
										{details.text}
									</h6>
								);
							default:
								return (
									<h2 className={className} key={index}>
										{details.text}
									</h2>
								);
						}
					}

					case "image":
						if (!details.images?.length) return null;

						return (
							<div className="articleImages" key={index}>
								<ImageCarousel images={details.images} />
							</div>
						);

					case "quote":
						return details.text ? (
							<blockquote className="articleQuote" key={index}>
								<p>{details.text}</p>

								{details.source && (
									<footer className="articleQuoteSource">
										— {details.source}
									</footer>
								)}
							</blockquote>
						) : null;

					case "list":
						return details.items?.length ? (
							<ul className="articleList" key={index}>
								{details.items.map((item, itemIndex) => (
									<li key={itemIndex}>{item}</li>
								))}
							</ul>
						) : null;

					default:
						return null;
				}
			})}
		</div>
	);
};

export default DisplayArticleContent;
