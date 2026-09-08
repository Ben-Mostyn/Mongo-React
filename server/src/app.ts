import cors from "cors";
import express from "express";
import articleRouter from "./routes/articleRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
	res.json({ message: "API running" });
});

app.use("/api/articles", articleRouter);

export default app;
