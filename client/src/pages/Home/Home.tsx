import BottomBanner from "../../components/BottomBanner/BottomBanner";
import ExploreCategories from "../../components/ExploreCategories/ExploreCategories";
import Banner from "./Banner/Banner";
import "./home.css";
import RecentArticles from "./RecentArticles/RecentArticles";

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
