import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import discogsRouter from "./routes/discogs";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "llm-discogs-backend"});
});

// Discogs-related routes (will use MCP later)
app.use("/api/discogs", discogsRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
