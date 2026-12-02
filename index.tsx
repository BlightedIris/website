import { renderToReadableStream } from "preact-render-to-string/stream"
import { Index } from "./pages/index.tsx";
import { join } from "path";
import { P404 } from "./pages/404.tsx";
import type { VNode } from "preact";
import { Profile } from "./pages/profile.tsx"
if (!Bun.env.ROOT_DIR) {
  throw new Error ("ROOT_DIR environment variable not set!")
}

// Bundle the browser-side timeline (React + react-chrono) into one JS and one CSS file, kept in memory.
const timeline_build = await Bun.build({
	entrypoints: [join(Bun.env.ROOT_DIR, "scripts", "timeline.tsx")],
	target: "browser",
	minify: true,
	define: { "process.env.NODE_ENV": JSON.stringify("production") },
});
if (!timeline_build.success) {
	throw new AggregateError(timeline_build.logs, "Timeline build failed");
}
const timeline_js = timeline_build.outputs.find((o) => o.kind === "entry-point")!;
const timeline_css = timeline_build.outputs.find((o) => o.path.endsWith(".css"))!;

// Without a doctype, browsers render in "quirks mode": an old compatibility mode with
// different layout rules (e.g. class names match case-insensitively).
const DOCTYPE = new TextEncoder().encode("<!DOCTYPE html>");

function html_response(node: VNode, status = 200) {
	const html = renderToReadableStream(node);
	const body = new ReadableStream({
		async start(controller) {
			controller.enqueue(DOCTYPE);
			for await (const chunk of html) controller.enqueue(chunk);
			controller.close();
		},
	});
	return new Response(body, { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

async function serve_page(page: string) {
	let item: Record<string, VNode> = {
		"home" : < Index />,
		"profile" : < Profile />,
		// "experience" : < Experience />,
		// "projects" : < Projects />,
	}
	if (item[page] == null) {
		return html_response(< P404 />, 404)
	}
	return html_response(item[page])
}

const server =  Bun.serve({
  port: 3000,
  
  routes: {
    "/": () =>  serve_page("home"),
    "/data/images/*": (req) => new Response(Bun.file(join(Bun.env.ROOT_DIR, decodeURIComponent(new URL(req.url).pathname)))), // Bun sets the right image type from the extension
    "/styles/*": (req) => new Response(Bun.file(join(Bun.env.ROOT_DIR, new URL(req.url).pathname)), {"headers" : {"Content-Type" : "text/css"}}),
    "/scripts/*": (req) => new Response(Bun.file(join(Bun.env.ROOT_DIR, new URL(req.url).pathname)), {"headers" : {"Content-Type" : "application/javascript"}}),
	"/timeline.js": () => new Response(timeline_js, {"headers" : {"Content-Type" : "application/javascript"}}),
	"/timeline.css": () => new Response(timeline_css, {"headers" : {"Content-Type" : "text/css"}}),
	"/profile": () => serve_page("profile"),
	"/experience" : () => serve_page("experience"),
	"/projects": () => serve_page("projects")
     }
    
});

console.log(`Listening on ${server.url}`);
