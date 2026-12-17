// 読者プレゼントPDFは発売日（2026-12-22 0:00 日本時間）まで非公開にする
const RELEASE = Date.parse("2026-12-22T00:00:00+09:00");

export default async (request) => {
  let path = new URL(request.url).pathname;
  try { path = decodeURIComponent(path); } catch {}
  if (Date.now() < RELEASE && path.toLowerCase().includes("nyuin-rehab-sheet")) {
    return new Response("読者プレゼントは12月22日に公開します。", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }
  // それ以外は通常の配信
};

export const config = { path: ["/downloads/*", "/Downloads/*"] };
