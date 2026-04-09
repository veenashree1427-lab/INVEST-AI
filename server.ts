import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Mock Market Data API
  app.get("/api/market/trending", (req, res) => {
    const trending = [
      { symbol: "AAPL", name: "Apple Inc.", price: 185.92, change: 1.2, trend: "up" },
      { symbol: "TSLA", name: "Tesla, Inc.", price: 175.34, change: -2.4, trend: "down" },
      { symbol: "NVDA", name: "NVIDIA Corp.", price: 875.28, change: 4.5, trend: "up" },
      { symbol: "MSFT", name: "Microsoft Corp.", price: 415.10, change: 0.8, trend: "up" },
      { symbol: "AMZN", name: "Amazon.com, Inc.", price: 178.15, change: 1.1, trend: "up" },
      { symbol: "GOOGL", name: "Alphabet Inc.", price: 154.20, change: 0.5, trend: "up" },
      { symbol: "META", name: "Meta Platforms", price: 495.30, change: 2.1, trend: "up" },
      { symbol: "BRK.B", name: "Berkshire Hathaway", price: 410.50, change: -0.2, trend: "down" },
    ];
    res.json(trending);
  });

  app.get("/api/market/history/:symbol", (req, res) => {
    const { symbol } = req.params;
    // Generate some mock historical data
    const data = Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      price: 100 + Math.random() * 50 + (i * 2),
    }));
    res.json({ symbol, data });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
