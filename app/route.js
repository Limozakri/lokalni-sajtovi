import { resolveBiz, siteDocument, htmlResponse } from "@/lib/site.mjs";
import { db } from "@/lib/db.mjs";
import { PG } from "@/lib/shared.mjs";
export const dynamic = "force-dynamic";

export async function GET(req) {
  const url = new URL(req.url);
  const { biz, origin, viaDomain } = await resolveBiz(url);
  if (biz) return htmlResponse(siteDocument(biz, origin, viaDomain));
  if (process.env.SHOW_DIRECTORY === "0") return htmlResponse("<!doctype html><title>Nije pronađeno</title><p>Sajt nije pronađen.</p>", 404);
  const list = await db.listBiz();
  const rows = list.map(b => `<li><a href="/?b=${PG.esc(b.slug)}">${PG.esc(b.name)}</a> <span>${PG.esc((PG.KINDS[b.kind] || {}).label || "")}${b.domain ? " · " + PG.esc(b.domain) : ""}</span> · <a href="/admin?b=${PG.esc(b.slug)}">admin</a></li>`).join("");
  return htmlResponse(`<!doctype html><html lang="sr-Latn-ME"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Platforma – sajtovi</title>
<style>body{font:16px/1.6 system-ui;max-width:760px;margin:60px auto;padding:0 20px}li{margin:8px 0}span{color:#667085}</style></head>
<body><h1>Sajtovi na platformi</h1><p>Spisak se vidi samo na adresi platforme. Na domenu klijenta otvara se njegov sajt.</p><ul>${rows}</ul></body></html>`);
}
