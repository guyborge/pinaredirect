const fs = require("fs");
const path = require("path");

const target = (process.env.REDIRECT_TARGET || "https://pinaparcel.com").trim().replace(/\/$/, "");
if (!target.startsWith("https://")) {
  console.error("REDIRECT_TARGET must be an https URL with no trailing slash.");
  process.exit(1);
}

const outDir = path.join(__dirname, "public");
fs.mkdirSync(outDir, { recursive: true });

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="refresh" content="0;url=${target}/" />
  <title>Redirecting…</title>
</head>
<body>
  <p>Redirecting to <a href="${target}/">PIN A PARCEL</a>…</p>
</body>
</html>
`;
fs.writeFileSync(path.join(outDir, "index.html"), html);
console.log(`Vercel redirect build OK → ${target}`);