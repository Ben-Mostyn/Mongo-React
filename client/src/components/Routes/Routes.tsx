import { Route, Routes } from "react-router-dom";
import About from "../../pages/About/About";
import ArticleDetail from "../../pages/ArticleDetail/ArticleDetail";
import Contact from "../../pages/Contact/Contact";
import { GetArticles } from "../../pages/getArticles/GetArticles";
import Home from "../../pages/Home/Home";

const AppRoutes = () => {
	return (
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/articles" element={<GetArticles />} />
			<Route path="/articles/:slug" element={<ArticleDetail />} />
			<Route path="/about" element={<About />} />
			<Route path="/contact" element={<Contact />} />
		</Routes>
	);
};

export default AppRoutes;
