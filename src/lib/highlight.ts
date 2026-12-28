import { decodeHTML } from "entities";
import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import cpp from "highlight.js/lib/languages/cpp";
import python from "highlight.js/lib/languages/python";
import sql from "highlight.js/lib/languages/sql";

for (const [name, grammar] of Object.entries({ bash, cpp, python, sql })) {
  hljs.registerLanguage(name, grammar);
}

export function highlightArticle(html: string) {
  return html.replace(/<pre([^>]*)><code class="language-([\w-]+)">([^<]*)<\/code><\/pre>/g,
    (block, attrs, language, content) => {
      const focus = attrs.includes("tabindex") ? "" : ' tabindex="0"';
      if (!hljs.getLanguage(language)) return block.replace("<pre", `<pre${focus}`);
      const code = hljs.highlight(decodeHTML(content), { language }).value;
      const label = language === "cpp" ? "C++" : language;
      return `<pre${attrs}${focus} data-language="${label}"><code class="language-${language}">${code}</code></pre>`;
    });
}
