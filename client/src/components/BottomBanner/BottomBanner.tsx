import { FaArrowRight } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import Button from "../Button/Button";
import "./bottomBanner.css";

const BottomBanner = () => {
	const handleClick = () => {
		console.log("subscribe");
	};
	return (
		<section className="bottomBanner">
			<div className="logoContainer">
				<IoMdMail size={100} className="bottomBannerLogo" />
			</div>
			<div className="bottomBannerText">
				<h4>Stay in the loop</h4>
				<p>
					Get the latest updates <br />
					straight to your inbox
				</p>
			</div>
			<div className="bottomBannerInput">
				<FaArrowRight size={90} className="arrowIcon" />
				<span>
					<input type="text" placeholder="Enter email address" />
					<Button
						text="Subscribe"
						onClick={handleClick}
						className="subscribeBtn"
					/>
				</span>
			</div>
		</section>
	);
};

export default BottomBanner;
