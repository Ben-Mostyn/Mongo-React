import BottomBanner from "../../components/BottomBanner/BottomBanner";
import ExploreCategories from "../../components/ExploreCategories/ExploreCategories";
import RecentArticles from "../../components/RecentArticles/RecentArticles";
import Banner from "./Banner/Banner";
import "./home.css";

const HomePage = () => {
	return (
		<div className="container">
			<Banner />
			<RecentArticles />
			<ExploreCategories />
			<BottomBanner />
		</div>
	);
};

export default HomePage;
