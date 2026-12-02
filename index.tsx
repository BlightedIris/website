import { renderToReadableStream } from "preact-render-to-string/stream"
import { Index } from "./pages/index.tsx";
import { join } from "path";
import { P404 } from "./pages/404.tsx";
import type { VNode } from "preact";
import { Profile } from "./pages/profile.tsx"
import { Experience } from "./pages/experience.tsx";
import { Projects } from "./pages/projects.tsx";
import { Contact } from "./pages/contact.tsx";
import { handle_contact } from "./utils/contact.ts";
if (!Bun.env.ROOT_DIR) {
  throw new Error ("ROOT_DIR environment variable not set!")
}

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
		"experience" : < Experience />,
		"projects" : < Projects />,
	}
	if (item[page] == null) {
		return html_response(< P404 />, 404)
	}
	return html_response(item[page])
}

const server =  Bun.serve({
  port: Number(Bun.env.PORT || 3000),
  hostname: "0.0.0.0",
  routes: {
    "/": () =>  serve_page("home"),
    "/data/images/*": (req) => new Response(Bun.file(join(Bun.env.ROOT_DIR, decodeURIComponent(new URL(req.url).pathname)))), // Bun sets the right image type from the extension
    "/styles/*": (req) => new Response(Bun.file(join(Bun.env.ROOT_DIR, new URL(req.url).pathname)), {"headers" : {"Content-Type" : "text/css"}}),
    "/scripts/*": (req) => new Response(Bun.file(join(Bun.env.ROOT_DIR, new URL(req.url).pathname)), {"headers" : {"Content-Type" : "application/javascript"}}),
	"/profile": () => serve_page("profile"),
	"/experience" : () => serve_page("experience"),
	"/projects": () => serve_page("projects"),
	"/contact": {
		// Show the form, plus the result of the last submission if there was one (?status=sent etc.)
		GET: (req) => html_response(< Contact status={new URL(req.url).searchParams.get("status")} />),
		// Receive the form, send the email, then redirect back to the page. Redirecting (instead of
		// answering the POST with a page) means refreshing the result page doesn't send the email again.
		POST: async (req) => Response.redirect(`/contact?status=${await handle_contact(req)}`, 303),
	},
     }
    
});

console.log(`Listening on ${server.url}`);
