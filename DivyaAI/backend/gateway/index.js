import express from "express";
import dotenv from "dotenv";
import { createProxyMiddleware } from "http-proxy-middleware";

dotenv.config();
import cors from "cors"
import cookieParser from "cookie-parser";
import { getCurrentUser } from "../controllers/user.controller.js";
import protect from "./middleware/auth.middleware.js";
const port = process.env.PORT;

const app = express();
app.use(cookieParser())
app.get("/api/me" ,protect ,getCurrentUser)

app.use(cors({
    origin:process.env.FRONTEND_URL,
    credentials:true
}))

app.use("/api/auth", createProxyMiddleware({
    target: process.env.AUTH_SERVICE,
    changeOrigin: true
}));


app.get("/", (req, res) => {
    res.json({ message: "hello from gateway" });
});

app.listen(port, () => {
    console.log(`gateway started at ${port}`);
});