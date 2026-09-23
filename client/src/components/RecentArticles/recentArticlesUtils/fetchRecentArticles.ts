export const fetchArticles = async () => {
	const response = await fetch("http://localhost:5001/api/articles/recent");

	if (!response.ok) {
		throw new Error("Failed to fetch recent articles");
	}

	const result = await response.json();

	return result;
};
