import mongoose from "mongoose";

export const connectDB = async () => {
	const mongoUri: string = process.env.MONGO_URI || "";
	try {
		if (!mongoUri || mongoUri === "") {
			console.log("Mongo Uri not fetched from env", mongoUri);
			process.exit(1);
		}

		await mongoose.connect(mongoUri);
		console.log("Mongo connected");
	} catch (error) {
		console.error("Failed to connect to mongo:", error);
		process.exit(1);
	}
};
