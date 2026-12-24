// Build-time entry: renders one page of the app to HTML in Node (see scripts/prerender.mjs).
// Not used in the browser.
import { renderToPipeableStream } from "react-dom/server";
import { Writable } from "node:stream";
import { HelmetProvider } from "react-helmet-async";
import App, { canPreload } from "./App";

export { canPreload };

export function render(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _encoding, done) {
        html += chunk.toString();
        done();
      },
    });
    sink.on("finish", () => resolve(html));

    const stream = renderToPipeableStream(
      <HelmetProvider context={{}}>
        <App url={url} />
      </HelmetProvider>,
      {
        // Wait until every lazily loaded section has rendered, then write it all out at once
        onAllReady() {
          stream.pipe(sink);
        },
        onShellError: reject,
        onError(error) {
          reject(error);
        },
      }
    );
  });
}
