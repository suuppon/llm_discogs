// server/src/routes/discogs.ts
import { Router } from "express";
import { searchReleasesWithMcp } from "../services/discogsService";

const router = Router();

/**
 * POST /api/discogs/search
 * body: { query: string, limit?: number }
 */
router.post("/search", async (req, res) => {
  const { query, limit } = req.body ?? {};

  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "query (string) is required" });
  }

  try {
    const results = await searchReleasesWithMcp({ query, limit });
    res.json({ results });
  } catch (err) {
    console.error("[Discogs search] error:", err);
    res.status(500).json({ error: "Discogs search failed" });
  }
});

export default router;