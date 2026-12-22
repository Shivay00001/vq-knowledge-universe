// Worker for the Knowledge Universe site. Static assets come from out/.
// It sets the download headers the Play files need: the .aab must arrive as an
// attachment with a binary content type, and the .apk/.zip get their real types.
const MIME = {
  ".aab": "application/octet-stream",
  ".apk": "application/vnd.android.package-archive",
  ".zip": "application/zip",
  ".md": "text/markdown; charset=utf-8",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const response = await env.ASSETS.fetch(request);
    const dot = url.pathname.lastIndexOf(".");
    const ext = dot >= 0 ? url.pathname.slice(dot).toLowerCase() : "";
    const type = MIME[ext];
    if (!response.ok || !type) return response;

    const headers = new Headers(response.headers);
    headers.set("Content-Type", type);
    headers.set("X-Content-Type-Options", "nosniff");
    if (ext === ".aab") {
      const name = url.pathname.split("/").pop() || "app.aab";
      headers.set("Content-Disposition", `attachment; filename="${name}"`);
      headers.set("Cache-Control", "public, max-age=300");
    }
    return new Response(response.body, { status: response.status, headers });
  },
};
