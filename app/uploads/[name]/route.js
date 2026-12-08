/* Samo za lokalni rad (DATA_DRIVER=file). U produkciji slike su u Supabase Storage-u. */
import { promises as fs } from "fs";
import path from "path";
const TYPES = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };
export async function GET(req, { params }) {
  const { name } = await params;
  if (!/^[\w-]+\.(jpg|png|webp)$/.test(name)) return new Response("Not found", { status: 404 });
  try {
    const buf = await fs.readFile(path.join(process.cwd(), "data", "uploads", name));
    return new Response(buf, { headers: { "content-type": TYPES[name.split(".").pop()], "cache-control": "public, max-age=31536000, immutable" } });
  } catch { return new Response("Not found", { status: 404 }); }
}
