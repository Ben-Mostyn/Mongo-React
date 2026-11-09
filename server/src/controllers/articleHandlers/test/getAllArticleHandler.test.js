import { beforeEach, describe, expect, jest, test } from "@jest/globals";

// Mock Article.find()
const mockFind = jest.fn();

jest.unstable_mockModule("../../../models/Article.js", () => ({
	Article: {
		find: mockFind,
	},
}));

// Import the controller AFTER mocking the model
const { default: getAllArticlesHandler } = await import(
	"../getAllArticlesHandler.js"
);

describe("Get All Articles test suite", () => {
	let res;

	beforeEach(() => {
		mockFind.mockReset();

		res = {
			status: jest.fn().mockReturnThis(),
			json: jest.fn().mockReturnThis(),
		};
	});

	test("returns 200 and all articles when articles exist", async () => {
		const articles = [
			{
				_id: "507f1f77bcf86cd799439011",
				title: "First Article",
				slug: "first-article",
			},
			{
				_id: "507f1f77bcf86cd799439012",
				title: "Second Article",
				slug: "second-article",
			},
		];

		mockFind.mockResolvedValue(articles);

		await getAllArticlesHandler(res);

		expect(mockFind).toHaveBeenCalledTimes(1);

		expect(res.status).toHaveBeenCalledWith(200);
		expect(res.json).toHaveBeenCalledWith(articles);
	});

	test("returns 404 when no articles exist", async () => {
		mockFind.mockResolvedValue([]);

		await getAllArticlesHandler(res);

		expect(mockFind).toHaveBeenCalledTimes(1);

		expect(res.status).toHaveBeenCalledWith(404);
		expect(res.json).toHaveBeenCalledWith({
			message: "No articles exist",
		});
	});

	test("returns 500 when database retrieval fails", async () => {
		const error = new Error("Database connection failed");

		mockFind.mockRejectedValue(error);

		await getAllArticlesHandler(res);

		expect(mockFind).toHaveBeenCalledTimes(1);

		expect(res.status).toHaveBeenCalledWith(500);
		expect(res.json).toHaveBeenCalledWith({
			message: "failed to get all articles",
		});
	});

	test("returns articles in the same order as the database result", async () => {
		const articles = [
			{ _id: "1", title: "Article A" },
			{ _id: "2", title: "Article B" },
			{ _id: "3", title: "Article C" },
		];

		mockFind.mockResolvedValue(articles);

		await getAllArticlesHandler(res);

		expect(res.status).toHaveBeenCalledWith(200);
		expect(res.json).toHaveBeenCalledWith(articles);
	});
});
