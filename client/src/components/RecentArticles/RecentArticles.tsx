import { useQuery } from "@tanstack/react-query";
import Button from "../Button/Button";
import "./recentArticles.css";
import { useNavigate } from "react-router-dom";
import { recentArticlesMap } from "./RecentArticlesMap";
import { fetchArticles } from "./recentArticlesUtils/fetchRecentArticles";

const RecentArticles = () => {
	const navigate = useNavigate();

	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["articles"],
		queryFn: fetchArticles,
	});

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
					onClick={() => console.log("view all not implemented yet")}
					className="viewAllArticlesBtn"
				/>
			</section>
			{recentArticlesMap(data, navigate)}
		</div>
	);
};

export default RecentArticles;
