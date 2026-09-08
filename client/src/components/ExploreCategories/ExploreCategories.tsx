import { FaGamepad, FaRobot } from "react-icons/fa";
import { IoFootball } from "react-icons/io5";
import { TfiThought } from "react-icons/tfi";
import "./exploreCategories.css";

const ExploreCategories = () => {
	return (
		<section className="exploreCategoriesContainer">
			<h3>Explore Categories</h3>
			<ul>
				<li>
					<IoFootball className="logo" />
					<a href="#">Football</a>
				</li>
				<li>
					<FaGamepad className="logo" />
					<a href="#">Gaming</a>
				</li>
				<li>
					<FaRobot className="logo" />
					<a href="#">Technology</a>
				</li>
				<li>
					<TfiThought className="logo" />
					<a href="#">Opinions</a>
				</li>
			</ul>
		</section>
	);
};

export default ExploreCategories;
