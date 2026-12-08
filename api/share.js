export default function handler(req, res) {
  const INFINITYFREE_SITE_URL = "https://anilgoud.rf.gd/news";

  const { id = "", article = "", t, d, i } = req.query;
  const articleId = id || article;

  const targetArticleUrl = articleId
    ? `${INFINITYFREE_SITE_URL}/index.php?article=${encodeURIComponent(articleId)}`
    : `${INFINITYFREE_SITE_URL}/index.php`;

  const userAgent = req.headers["user-agent"] || "";
  const isBot = /WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|LinkedInBot|Slackbot|Discordbot/i.test(
    userAgent
  );

  if (!isBot) {
    res.writeHead(302, { Location: targetArticleUrl });
    res.end();
    return;
  }

  const title = t || "The Daily Chronicle - Breaking News";
  const desc = d || "Click to read the full news story on The Daily Chronicle.";
  const img = i || "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80";

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers.host || "";
  const currentUrl = `${proto}://${host}${req.url}`;

  const html = `<!DOCTYPE html>
<html lang="en" prefix="og: http://ogp.me/ns#">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(title)}</title>
  <meta property="og:site_name" content="The Daily Chronicle">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(desc)}">
  <meta property="og:image" content="${escapeHtml(img)}">
  <meta property="og:image:secure_url" content="${escapeHtml(img)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:url" content="${escapeHtml(currentUrl)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(desc)}">
  <meta name="twitter:image" content="${escapeHtml(img)}">
</head>
<body>Redirecting...</body>
</html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.status(200).send(html);
}
