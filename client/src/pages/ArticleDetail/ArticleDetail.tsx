import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import DisplayArticle from "../../components/DisplayArticle/DisplayArticle";
import { fetchArticle } from "./ArticleDetailUtils/fetchArticle";

const ArticleDetail = () => {
	// Because we called this slug in our react routes we can get each seperate slug like this as 'slug'.
	const { slug } = useParams();

	// Need to remember. query key needs the actual slug passed in here also or the cache will refresh for every article duhhh
	const { data, isLoading, isError } = useQuery({
		queryKey: ["articleSlug", slug],
		queryFn: () => fetchArticle(slug),
		enabled: !!slug,
	});

	// console.log(data);

	// Deffo need to add a cool spinner or somethin
	if (isLoading) {
		return <h2>Loading article</h2>;
	}

	if (isError || !data) {
		return <h2>Error fetching this article</h2>;
	}

	return <DisplayArticle data={data} />;
};

export default ArticleDetail;
