import express from "express";
import cors from "cors";
import helmet from "helmet";
import { randomUUID, timingSafeEqual } from "node:crypto";

const app = express();
const PORT = process.env.PORT || 4000;
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));

let articles = [
  { id: "a1", title: "বাংলাদেশ ক্রিকেট: নতুন মৌসুমের প্রস্তুতি শুরু", category: "ক্রিকেট", summary: "দলের প্রস্তুতি, অনুশীলন ও আসন্ন ম্যাচ নিয়ে সর্বশেষ আপডেট।", date: "আজ", published: true },
  { id: "a2", title: "ফুটবলে তরুণ খেলোয়াড়দের সম্ভাবনা", category: "ফুটবল", summary: "দেশের ফুটবলে নতুন প্রতিভা ও উন্নয়ন নিয়ে বিশেষ প্রতিবেদন।", date: "গতকাল", published: true },
  { id: "a3", title: "ফিটনেস ও খেলাধুলা: নিয়মিত অনুশীলনের গুরুত্ব", category: "ফিচার", summary: "নিরাপদ অনুশীলন, বিশ্রাম এবং দলগত খেলার উপকারিতা।", date: "১৮ ডিসেম্বর", published: true }
];
let fixtures = [
  { id: "m1", sport: "ক্রিকেট", event: "বাংলাদেশ বনাম প্রতিপক্ষ", detail: "আন্তর্জাতিক ম্যাচ", date: "শিডিউল ঘোষণা হলে আপডেট হবে", status: "আসন্ন" },
  { id: "m2", sport: "ফুটবল", event: "লিগ ম্যাচ", detail: "ফুটবল", date: "শিডিউল ঘোষণা হলে আপডেট হবে", status: "আসন্ন" }
];

function adminOnly(req, res, next) {
  const expected = process.env.ADMIN_API_KEY || "";
  const supplied = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!expected || supplied.length !== expected.length ||
      !timingSafeEqual(Buffer.from(supplied), Buffer.from(expected))) {
    return res.status(401).json({ error: "অনুমোদিত অ্যাক্সেস প্রয়োজন" });
  }
  next();
}

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "ArenaPulse BD API" }));
app.get("/api/articles", (_req, res) => res.json(articles.filter(a => a.published)));
app.get("/api/fixtures", (_req, res) => res.json(fixtures));
app.get("/api/admin/summary", adminOnly, (_req, res) => res.json({
  articles: articles.length, published: articles.filter(a => a.published).length,
  fixtures: fixtures.length, status: "পরিচালনা সিস্টেম সচল"
}));
app.post("/api/admin/articles", adminOnly, (req, res) => {
  const { title, category, summary } = req.body || {};
  if (![title, category, summary].every(v => typeof v === "string" && v.trim()) ||
      title.length > 140 || category.length > 40 || summary.length > 500) {
    return res.status(400).json({ error: "শিরোনাম, বিভাগ ও ৫০০ অক্ষরের মধ্যে সারাংশ দিন" });
  }
  const article = { id: randomUUID(), title: title.trim(), category: category.trim(),
    summary: summary.trim(), date: new Date().toLocaleDateString("bn-BD"), published: true };
  articles = [article, ...articles];
  res.status(201).json(article);
});
app.delete("/api/admin/articles/:id", adminOnly, (req, res) => {
  const before = articles.length;
  articles = articles.filter(a => a.id !== req.params.id);
  if (before === articles.length) return res.status(404).json({ error: "খবরটি পাওয়া যায়নি" });
  res.status(204).end();
});
app.use("/api", (_req, res) => res.status(404).json({ error: "API route পাওয়া যায়নি" }));
app.listen(PORT, () => console.log(`ArenaPulse BD API listening on :${PORT}`));
