import "./banner.css";
import Button from "../../../components/Button/Button";

const Banner = () => {
	const handleClick = () => {
		console.log("Button clicked");
	};

	return (
		<section className="banner">
			<div className="bannerText">
				<div className="bannerHeadingContainer">
					<h2>
						Technology, Football <br /> and <span>everything</span> in between{" "}
					</h2>
				</div>
				<div className="bannerTextBlockContainer">
					<p>
						Articles, opinions and personal takes <br /> on tech, football,
						gaming and more.
					</p>
				</div>
				<div className="bannerButtonContainer">
					<Button
						text="Browse Articles"
						onClick={handleClick}
						className="bannerBtn"
					/>
				</div>
			</div>
			<div className="bannerImages">
				<div className="images">
					<img
						className="notebook"
						src="../../../public/Images/ChatGPT Image Jul 12, 2026, 07_01_04 PM.png"
						alt="Note book"
					/>
					<img
						className="codingImage"
						src="../../../public/Images/Screenshot 2026-07-12 185735.png"
						alt="HTML"
					/>
					<img
						className="footballNet"
						src="../../../public/Images/pexels-franco-monsalvo-252430633-37391237.jpg"
						alt="Football Net"
					/>
					<img
						className="oldTrafford"
						src="../../../public/Images/pexels-mylokaye-16902034.jpg"
						alt="Football Stadium"
					/>
				</div>
			</div>
		</section>
	);
};

export default Banner;
