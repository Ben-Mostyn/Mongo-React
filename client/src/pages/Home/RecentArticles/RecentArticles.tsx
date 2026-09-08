import Button from "../../../components/Button/Button";
import "./recentArticles.css";

const dummyData = [
	{
		image: "../../../../public/Images/pexels-mylokaye-16902034.jpg",
		genre: "Football",
		title: "Welcome to Old Trafford",
		description:
			"This article describes a football match from 1980, in this match a team won and another lost",
		readEstimation: "6 mins",
		date: new Date().toLocaleString("en-GB", {
			year: "numeric",
			month: "numeric",
			day: "numeric",
		}),
	},
	{
		image: "../../../../public/Images/pexels-mylokaye-16902034.jpg",
		genre: "Football",
		title: "Welcome to Old Trafford",
		description:
			"This article describes a football match from 1980, in this match a team won and another lost",
		readEstimation: "6 mins",
		date: new Date().toLocaleString("en-GB", {
			year: "numeric",
			month: "numeric",
			day: "numeric",
		}),
	},
	{
		image: "../../../../public/Images/pexels-mylokaye-16902034.jpg",
		genre: "Football",
		title: "Welcome to Old Trafford",
		description:
			"This article describes a football match from 1980, in this match a team won and another lost",
		readEstimation: "6 mins",
		date: new Date().toLocaleString("en-GB", {
			year: "numeric",
			month: "numeric",
			day: "numeric",
		}),
	},
	{
		image: "../../../../public/Images/pexels-mylokaye-16902034.jpg",
		genre: "Football",
		title: "Welcome to Old Trafford",
		description:
			"This article describes a football match from 1980, in this match a team won and another lost",
		readEstimation: "6 mins",
		date: new Date().toLocaleString("en-GB", {
			year: "numeric",
			month: "numeric",
			day: "numeric",
		}),
	},
];

type ArticlesType = {
	image: string;
	genre: string;
	title: string;
	description: string;
	readEstimation: string;
	date: string;
};

const recentArticlesMap = (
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
					{/* {article.image} */}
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

const RecentArticles = () => {
	const handleReadMore = () => {
		console.log("read more clicked");
	};
	return (
		<div className="recentArticlesContainer">
			<section className="recentArticlesHeader">
				<h2>Recent Articles</h2>
				<Button
					text="View all articles"
					onClick={handleReadMore}
					className="viewAllArticlesBtn"
				/>
			</section>
			{recentArticlesMap(dummyData, handleReadMore)}
		</div>
	);
};

export default RecentArticles;
