import { renderToReadableStream } from "preact-render-to-string/stream"
import { Index } from "./pages/index.tsx";
import { join } from "path";

if (!Bun.env.ROOT_DIR) {
  throw new Error ("ROOT_DIR environment variable not set!")
}


async function serve_home() {
  const stream = renderToReadableStream( <Index />);
  return new Response(stream, {headers: {"Content-Type": "text/html; charset=utf-8"}})

}

const server =  Bun.serve({
  port: 3000,
  
  routes: {
    "/": () =>  serve_home(),
    "/data/images/*": (req) => new Response(Bun.file(join(Bun.env.ROOT_DIR, new URL(req.url).pathname)), {"headers": {"Content-Type": "image/png "}}),
    "/styles.css": () => new Response(Bun.file(join(Bun.env.ROOT_DIR, "styles.css")), {"headers" : {"Content-Type" : "text/plain"}}),
    "/background.js": () => new Response(Bun.file(join(Bun.env.ROOT_DIR, "background.js")), {"headers" : {"Content-Type" : "application/javascript"}})
     }
    
});

console.log(`Listening on ${server.url}`);
