export async function GET() {
  const k = process.env.INDEXNOW_KEY;
  return k ? new Response(k, { headers: { "content-type": "text/plain; charset=utf-8" } }) : new Response("Not found", { status: 404 });
}
