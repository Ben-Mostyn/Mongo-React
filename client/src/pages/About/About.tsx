import "./about.css";

const About = () => {
	return (
		<main className="aboutPage">
			<header className="aboutHeader">
				<span className="aboutLabel">ABOUT US</span>
				<h1>
					The <span>XP</span> Grind
				</h1>
				<p>
					A place for opinions, discussions and everything we love talking
					about.
				</p>
			</header>

			<div className="aboutContent">
				<section className="aboutSection">
					<h2>What is The XP Grind?</h2>
					<p>
						The XP Grind is a place to come and enjoy articles and opinions
						about your favourite topics such as Gaming, Football, Technology,
						and much more!
					</p>
				</section>

				<section className="aboutSection">
					<h2>How to reach us</h2>
					<p>
						You can reach us on many social media platforms. These will be
						listed soon.
					</p>
				</section>

				<section className="aboutSection aboutFaq">
					<h2>Frequently Asked Questions</h2>

					<ul className="faqList">
						<li className="faqItem">
							<h3>What is the meaning of life?</h3>
							<p>
								Who knows? Maybe don't come to a personal project of a no-life
								dev asking those.
							</p>
						</li>

						<li className="faqItem">
							<h3>Are we alone in the universe?</h3>
							<p>
								Probably not, tbh. With the size and scale of the universe and
								how much time has elapsed, there has to be something somewhere.
							</p>
						</li>

						<li className="faqItem">
							<h3>Is time travel possible?</h3>
							<p>Into the future, yes. Into the past? Maybe not. Or maybe.</p>
						</li>
					</ul>
				</section>
			</div>
		</main>
	);
};

export default About;
