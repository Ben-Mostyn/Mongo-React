type STATUS = "draft" | "published";

type COVER_IMAGE = {
	url?: string | null;
	alt?: string | null;
};

type IMAGE = {
	url?: string | null;
	alt?: string | null;
	caption?: string | null;
};

export interface ArticleContentType {
	type: string | null;
	text?: string | null;
	level?: number | null;
	url?: string | null;
	alt?: string | null;
	caption?: string | null;
	images?: IMAGE[] | null;
	items?: string[] | null;
	source?: string | null;
}

export interface ArticleType {
	title: string;
	genre: string;
	author?: string | null;
	slug: string;
	excerpt?: string | null;
	status?: STATUS | null;
	coverImage?: COVER_IMAGE | null;
	tags?: string[] | null;
	content: ArticleContentType[];
	publishedAt?: Date | null;
}
