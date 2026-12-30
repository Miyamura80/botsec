import { renderToString } from "preact-render-to-string";
import { pageAt } from "./pages.tsx";

/** Used by the build only, to write each page's HTML. */
export function render(path: string) {
    const Current = pageAt(path);
    return renderToString(<Current />);
}
