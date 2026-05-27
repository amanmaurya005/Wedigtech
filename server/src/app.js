import express from "express";
import cors from "cors";
import urlRoutes from "./routes/urlRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import { redirectToOriginalUrl } from "./controllers/urlController.js";

const app = express();

const frontend=process.env.VITE_BASEURL
app.use(
    cors({
        origin:frontend,
        credentials:true,
    })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Mini URL Shortener API is running",
  });
});

app.use("/api", urlRoutes);
app.get("/:code", redirectToOriginalUrl);

app.use(notFound);
app.use(errorHandler);

export default app;
