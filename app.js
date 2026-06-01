import express from "express";
import bookRoute from "./routes/book.route.js";

const app = express();

app.use(express.json());

app.use("/book",bookRoute);

export default app;