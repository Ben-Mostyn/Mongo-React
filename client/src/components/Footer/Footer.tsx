/** biome-ignore-all lint/a11y/useValidAnchor: <explanation> */
import "./footer.css";
import { FaFacebook, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { RiInstagramFill } from "react-icons/ri";

const Footer = () => {
	return (
		<footer>
			<section className="main">
				<h4>
					The <span className="XP">XP</span> Grind
				</h4>
				<p>
					Get your fix of articles, <br /> and opinion pieces.
				</p>
				<div className="footerIcons">
					<RiInstagramFill className="icons" />
					<FaXTwitter className="icons" />
					<FaFacebook className="icons" />
					<FaYoutube className="icons" />
				</div>
			</section>
			<section className="quickLinks">
				<h5>Quick Links</h5>
				<ul>
					<li>
						<a href="#">Home</a>
					</li>
					<li>
						<a href="#">Articles</a>
					</li>
					<li>
						<a href="#">About</a>
					</li>
					<li>
						<a href="#">Contact</a>
					</li>
				</ul>
			</section>
			<section className="Categories">
				<h5>Categories</h5>
				<ul>
					<li>
						<a href="#">Football</a>
					</li>
					<li>
						<a href="#">Technology</a>
					</li>
					<li>
						<a href="#">Gaming</a>
					</li>
				</ul>
			</section>
			<section className="Contact">
				<h5>Contact</h5>
				<ul>
					<li>
						<a href="#">Someemailaddress@blahhhtsxhsg</a>
					</li>
				</ul>
			</section>
			<section className="logo">
				<span>XP</span>
			</section>
		</footer>
	);
};

export default Footer;
