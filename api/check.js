// ClaimCheck API — Vercel-style serverless function.
// Set GROK_API_KEY in the deployment environment. Never expose it to the browser.
//
// Flow: extract checkable claims with Grok, then ask Grok to verify each
// claim against primary sources and return structured JSON for the UI.

const MODEL = process.env.GROK_MODEL || "grok-4";

const SYSTEM = `You are ClaimCheck, a claim-verification assistant.
Given a social media post, extract 3-5 checkable claims and verify each
against primary sources (official pages first). Be conservative:
- "true": supported by a primary source
- "ex": exaggerated or missing key conditions
- "false": contradicted by a primary source
- "unknown": cannot verify from available sources
Never invent sources or URLs. If you cannot cite a real primary source,
mark the claim "unknown" and omit src.
Reply with JSON only, in Chinese, matching this shape:
{"verdict":"one-line overall judgement",
 "claims":[{"s":"true|ex|false|unknown","t":"claim","d":"evidence and caveats",
            "src":"https://...","srcName":"source name"}],
 "next":"suggested next step for the reader"}`;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const text = (req.body && req.body.text || "").slice(0, 8000).trim();
  if (!text) return res.status(400).json({ error: "text is required" });
  if (!process.env.GROK_API_KEY) {
    return res.status(501).json({ error: "GROK_API_KEY not configured" });
  }

  const r = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROK_API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: text },
      ],
    }),
  });

  if (!r.ok) {
    return res.status(502).json({ error: `Grok API error ${r.status}` });
  }
  const data = await r.json();
  try {
    const parsed = JSON.parse(data.choices[0].message.content);
    return res.status(200).json(parsed);
  } catch {
    return res.status(502).json({ error: "Could not parse Grok response" });
  }
}
