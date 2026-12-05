import handler, { createScheduledHandler, PluginBridge } from "@emdash-cms/cloudflare/worker";

export { PluginBridge };

// Astro has one error page (src/pages/404.astro, Indonesian) and serves the
// prerendered copy without running middleware, so the language swap lives
// here: a 404 for a URL under /en/ gets the prerendered English page
// (src/pages/en/404.astro) from the static assets, still with a 404 status.
// If that asset can't be read, the Indonesian page stays.
const isEnglish = (path: string) => path === "/en" || path.startsWith("/en/");

async function englishNotFound(response: Response, request: Request, env: Env): Promise<Response> {
	const assets = (env as Env & { ASSETS?: Fetcher }).ASSETS;
	const page = await assets?.fetch(new URL("/en/404/", request.url)).catch(() => undefined);
	if (!page?.ok) return response;
	const headers = new Headers(response.headers);
	headers.delete("content-length");
	headers.delete("etag");
	return new Response(page.body, { status: 404, statusText: "Not Found", headers });
}

export default {
	...handler,
	async fetch(request, env, ctx) {
		const response = await handler.fetch!(request, env, ctx);
		if (
			response.status === 404 &&
			request.method === "GET" &&
			isEnglish(new URL(request.url).pathname) &&
			response.headers.get("content-type")?.includes("text/html")
		) {
			return englishNotFound(response, request, env);
		}
		return response;
	},
	scheduled: createScheduledHandler(),
} satisfies ExportedHandler<Env>;
