import { beforeEach, describe, expect, jest, test } from "@jest/globals";

// Mock Article.create BEFORE importing the controller
const mockCreate = jest.fn();

jest.unstable_mockModule("../../../models/Article.js", () => ({
	Article: {
		create: mockCreate,
	},
}));

const { default: createArticleHandler } = await import(
	"../createArticleHandler.js"
);

describe("Create Article test suite", () => {
	let req;
	let res;

	beforeEach(() => {
		mockCreate.mockReset();

		req = {
			body: {
				title: "Test Article",
				slug: "test-article",
				content: [{ type: "paragraph", text: "Test content" }],
				status: "draft",
			},
		};

		res = {
			status: jest.fn().mockReturnThis(),
			json: jest.fn().mockReturnThis(),
		};
	});

	test("returns 400 when title is missing", async () => {
		delete req.body.title;

		await createArticleHandler(req, res);

		expect(res.status).toHaveBeenCalledWith(400);
		expect(res.json).toHaveBeenCalledWith({
			message: "Title is missing but is required for creation",
		});
		expect(mockCreate).not.toHaveBeenCalled();
	});

	test("returns 400 when slug is missing", async () => {
		delete req.body.slug;

		await createArticleHandler(req, res);

		expect(res.status).toHaveBeenCalledWith(400);
		expect(res.json).toHaveBeenCalledWith({
			message: "Slug is missing but is required for creation",
		});
		expect(mockCreate).not.toHaveBeenCalled();
	});

	test("returns 400 when content is missing", async () => {
		delete req.body.content;

		await createArticleHandler(req, res);

		expect(res.status).toHaveBeenCalledWith(400);
		expect(res.json).toHaveBeenCalledWith({
			message: "content is missing but is required for creation",
		});
		expect(mockCreate).not.toHaveBeenCalled();
	});

	test("returns 400 when content is not an array", async () => {
		req.body.content = "Invalid content";

		await createArticleHandler(req, res);

		expect(res.status).toHaveBeenCalledWith(400);
		expect(res.json).toHaveBeenCalledWith({
			message: "content is missing but is required for creation",
		});
		expect(mockCreate).not.toHaveBeenCalled();
	});

	test("returns 400 when content is an empty array", async () => {
		req.body.content = [];

		await createArticleHandler(req, res);

		expect(res.status).toHaveBeenCalledWith(400);
		expect(res.json).toHaveBeenCalledWith({
			message: "content is missing but is required for creation",
		});
		expect(mockCreate).not.toHaveBeenCalled();
	});

	test("creates a draft article successfully", async () => {
		const createdArticle = {
			_id: "article-123",
			...req.body,
			publishedAt: null,
		};

		mockCreate.mockResolvedValue(createdArticle);

		await createArticleHandler(req, res);

		expect(mockCreate).toHaveBeenCalledWith({
			...req.body,
			publishedAt: null,
		});

		expect(res.status).toHaveBeenCalledWith(201);
		expect(res.json).toHaveBeenCalledWith(createdArticle);
	});

	test("sets publishedAt when article is published", async () => {
		req.body.status = "published";

		const createdArticle = {
			_id: "article-123",
			...req.body,
			publishedAt: new Date(),
		};

		mockCreate.mockResolvedValue(createdArticle);

		const before = Date.now();

		await createArticleHandler(req, res);

		const after = Date.now();

		expect(mockCreate).toHaveBeenCalledWith({
			...req.body,
			publishedAt: expect.any(Date),
		});

		const passedArticle = mockCreate.mock.calls[0][0];

		expect(passedArticle.publishedAt.getTime()).toBeGreaterThanOrEqual(before);
		expect(passedArticle.publishedAt.getTime()).toBeLessThanOrEqual(after);

		expect(res.status).toHaveBeenCalledWith(201);
		expect(res.json).toHaveBeenCalledWith(createdArticle);
	});

	test("returns 409 when slug already exists", async () => {
		const duplicateError = new Error("Duplicate key");
		duplicateError.code = 11000;

		mockCreate.mockRejectedValue(duplicateError);

		await createArticleHandler(req, res);

		expect(res.status).toHaveBeenCalledWith(409);
		expect(res.json).toHaveBeenCalledWith({
			message: "An article with this slug already exists",
		});
	});

	test("returns 500 when database creation fails", async () => {
		const error = new Error("Database connection failed");

		mockCreate.mockRejectedValue(error);

		const consoleSpy = jest
			.spyOn(console, "error")
			.mockImplementation(() => {});

		try {
			await createArticleHandler(req, res);

			expect(res.status).toHaveBeenCalledWith(500);
			expect(res.json).toHaveBeenCalledWith({
				message: "Failed to create article",
			});
			expect(consoleSpy).toHaveBeenCalledWith(error);
		} finally {
			consoleSpy.mockRestore();
		}
	});
});
