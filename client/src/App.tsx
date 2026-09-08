import "./App.css";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/navbar/navbar";
import AppRoutes from "./components/Routes/Routes";

const App = () => {
	return (
		<div className="app">
			<Navbar />
			<main className="mainContent">
				<AppRoutes />
			</main>
			<Footer />
		</div>
	);
};

export default App;
