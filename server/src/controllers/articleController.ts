import type { Request, Response } from "express";
import createArticleHandler from "./articleHandlers/createArticleHandler.js";
import deleteArticleByIdHandler from "./articleHandlers/deleteArticleByIdHandler.js";
import getAllArticlesHandler from "./articleHandlers/getAllArticlesHandler.js";
import getArticleBySlugHandler from "./articleHandlers/getArticleBySlugHandler.js";
import getRecentArticlesHandler from "./articleHandlers/getRecentArticlesHandler.js";
import updateArticleByIdHandler from "./articleHandlers/updateArticleByIdHandler.js";

export const getAllArticles = async (_: Request, res: Response) => {
	return getAllArticlesHandler(res);
};

export const getArticleBySlug = (req: Request, res: Response) => {
	return getArticleBySlugHandler(req, res);
};

export const createArticle = (req: Request, res: Response) => {
	return createArticleHandler(req, res);
};

export const updateArticleById = async (req: Request, res: Response) => {
	return updateArticleByIdHandler(req, res);
};

export const deleteArticleById = async (req: Request, res: Response) => {
	return deleteArticleByIdHandler(req, res);
};

export const getRecentArticles = (req: Request, res: Response) => {
	return getRecentArticlesHandler(req, res);
};
