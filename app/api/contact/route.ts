export async function POST(request: Request) {
  const data = await request.json().catch(() => ({}))
  console.log("[v0] Contact submission received:", data)
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  })
}
