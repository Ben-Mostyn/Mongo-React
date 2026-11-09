import { beforeEach, describe, expect, jest, test } from "@jest/globals";

// Mock the Mongoose method
const mockFindByIdAndDelete = jest.fn();

jest.unstable_mockModule("../../../models/Article.js", () => ({
	Article: {
		findByIdAndDelete: mockFindByIdAndDelete,
	},
}));

// Import controller AFTER mocking the model
const { default: deleteArticleByIdHandler } = await import(
	"../deleteArticleByIdHandler.js"
);

describe("Delete Article By ID test suite", () => {
	let req;
	let res;

	beforeEach(() => {
		mockFindByIdAndDelete.mockReset();

		req = {
			params: {
				id: "507f1f77bcf86cd799439011",
			},
		};

		res = {
			status: jest.fn().mockReturnThis(),
			json: jest.fn().mockReturnThis(),
		};
	});

	test("returns 404 when article ID is missing", async () => {
		delete req.params.id;

		await deleteArticleByIdHandler(req, res);

		expect(res.status).toHaveBeenCalledWith(404);
		expect(res.json).toHaveBeenCalledWith({
			message: "No id found for the deletion of requested article",
		});

		expect(mockFindByIdAndDelete).not.toHaveBeenCalled();
	});

	test("deletes an article successfully", async () => {
		const deletedArticle = {
			_id: req.params.id,
			title: "Test Article",
			slug: "test-article",
		};

		mockFindByIdAndDelete.mockResolvedValue(deletedArticle);

		await deleteArticleByIdHandler(req, res);

		expect(mockFindByIdAndDelete).toHaveBeenCalledTimes(1);
		expect(mockFindByIdAndDelete).toHaveBeenCalledWith(
			"507f1f77bcf86cd799439011",
		);

		expect(res.status).toHaveBeenCalledWith(200);
		expect(res.json).toHaveBeenCalledWith({
			message: "article deleted successfully",
		});
	});

	test("returns 500 when database deletion fails", async () => {
		const error = new Error("Database connection failed");

		mockFindByIdAndDelete.mockRejectedValue(error);

		await deleteArticleByIdHandler(req, res);

		expect(mockFindByIdAndDelete).toHaveBeenCalledWith(req.params.id);

		expect(res.status).toHaveBeenCalledWith(500);
		expect(res.json).toHaveBeenCalledWith({
			message: "error when attempting to delete article",
			error,
		});
	});

	test("returns 200 when article does not exist (current behaviour)", async () => {
		mockFindByIdAndDelete.mockResolvedValue(null);

		await deleteArticleByIdHandler(req, res);

		expect(mockFindByIdAndDelete).toHaveBeenCalledWith(req.params.id);

		expect(res.status).toHaveBeenCalledWith(200);
		expect(res.json).toHaveBeenCalledWith({
			message: "article deleted successfully",
		});
	});
});
