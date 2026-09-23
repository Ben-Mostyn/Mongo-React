import { useQuery } from "@tanstack/react-query";
import Button from "../Button/Button";
import "./recentArticles.css";
import { useEffect } from "react";
import { recentArticlesMap } from "./RecentArticlesMap";
import { fetchArticles } from "./recentArticlesUtils/fetchRecentArticles";

const RecentArticles = () => {
	const handleReadMore = () => {
		console.log("read more clicked");
	};

	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["articles"],
		queryFn: fetchArticles,
	});

	useEffect(() => {
		console.log(data);
	}, [data]);
	if (isLoading) {
		return <p>Loading content</p>;
	}

	if (isError) {
		return (
			<div className="recentArticlesContainer">
				<section className="recentArticlesHeader">
					<h2>Recent Articles</h2>
					<p>{error.message}</p>
				</section>
			</div>
		);
	}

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
			{recentArticlesMap(data, handleReadMore)}
		</div>
	);
};

export default RecentArticles;
