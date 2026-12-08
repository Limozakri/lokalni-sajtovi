/* Javlja Bing-u (i ostalima u IndexNow mrezi) da je sajt izmijenjen. */
export async function pingIndexNow(domain) {
  const key = process.env.INDEXNOW_KEY;
  if (!key || !domain) return { skipped: true };
  const base = "https://" + domain;
  try {
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST", headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: domain, key, keyLocation: base + "/indexnow.txt", urlList: [base + "/", base + "/llms.txt", base + "/sitemap.xml"] })
    });
    return { status: r.status };
  } catch (e) { return { error: String(e) }; }
}
