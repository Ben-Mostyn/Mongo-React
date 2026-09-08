import "./navbar.css";

const Navbar = () => {
	return (
		<nav>
			<div className="nav">
				<h1>
					The <span>XP</span> Grind
				</h1>
				<ul>
					<a href="/">
						<li>Home</li>
					</a>
					<a href="/articles">
						<li>Articles</li>
					</a>
					<a href="/about">
						<li>About</li>
					</a>
					<a href="/contact">
						<li>Contact</li>
					</a>
				</ul>
			</div>
		</nav>
	);
};

export default Navbar;
