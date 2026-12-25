// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import fs from "node:fs";
import path from "node:path";

const SITE = "https://andriantam.com";

// Writes Cloudflare Pages' _redirects file after the build, so every old URL
// (/article/<blogger id>, /portfolio/<flickr album id>, /web-development, /project/...)
// 301s to its new home and keeps its Google ranking.
/** @returns {import("astro").AstroIntegration} */
function legacyRedirects() {
  return {
    name: "legacy-redirects",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        /** @param {string} name */
        const read = (name) => {
          const f = path.resolve("src/data/snapshots", `${name}.json`);
          return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : [];
        };
        // Cloudflare Pages allows 2,000 static rules but only 100 dynamic (wildcard or :splat) ones, and an early
        // wildcard can push every later rule into the dynamic budget. So: all exact rules first, wildcards last.
        const lines = [
          "# Generated at build time by astro.config.mjs",
          "/article /articles 301",
          "/web-development /portfolio 301",
          "/photography /portfolio 301",
          // /play became /tools in December 2026
          "/play /tools 301",
          "/play/photography-simulator /tools/photography-simulator 301",
          "/play/through-the-wall /tools/through-the-wall 301",
          "/play/crop-factor /tools/crop-factor 301",
        ];
        const hidden = new Set(JSON.parse(fs.readFileSync(path.resolve("src/data/hidden-articles.json"), "utf8")).titles);
        for (const a of read("articles")) {
          if (hidden.has(a.title.trim())) lines.push(`/article/${a.id} /articles 301`, `/articles/${a.slug} /articles 301`);
          else lines.push(`/article/${a.id} /articles/${a.slug} 301`);
        }
        for (const a of read("albums")) lines.push(`/portfolio/${a.id} /portfolio/${a.slug} 301`);
        lines.push("/project/* /portfolio 301", "/journal/* /articles/:splat 301", "/article/* /articles 301", "/play/* /tools/:splat 301");
        const out = new URL("_redirects", dir);
        fs.writeFileSync(out, lines.join("\n") + "\n");
        logger.info(`wrote ${lines.length - 1} redirects`);

        // Cloudflare reads _redirects and sends real 301s. A static file at an old URL could take precedence over
        // a redirect rule, so no stub pages are written there (Pages builds set CF_PAGES=1, Workers Builds set WORKERS_CI=1).
        if (process.env.CF_PAGES || process.env.WORKERS_CI) {
          logger.info("Cloudflare build: using _redirects only, no redirect pages");
          return;
        }

        // Any other static host without _redirects support (for example DigitalOcean App Platform): write a small
        // redirect page at each exact old URL, and teach the 404 page the wildcard rules. These pages answer with
        // HTTP 200, so they are a fallback only. They are deliberately NOT noindex: noindex on a page that points at
        // a canonical tells Google to drop the old URL instead of passing its ranking to the new one.
        const root = decodeURIComponent(dir.pathname);
        const rules = lines.filter((l) => l.startsWith("/")).map((l) => l.split(" "));
        let stubs = 0;
        for (const [from, to] of rules) {
          if (from.includes("*")) continue;
          const file = path.join(root, from, "index.html");
          if (fs.existsSync(file)) continue;
          const url = new URL(to, SITE).toString();
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(
            file,
            `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title>` +
              `<link rel="canonical" href="${url}">` +
              `<meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script>` +
              `</head><body><a href="${to}">This page has moved.</a></body></html>`,
          );
          stubs++;
        }
        const wild = rules
          .filter(([from]) => from.endsWith("/*"))
          .map(([from, to]) => [from.slice(0, -1), to.replace(":splat", "")]);
        const notFound = path.join(root, "404.html");
        if (fs.existsSync(notFound)) {
          const script =
            `<script>(function(){var p=location.pathname,w=${JSON.stringify(wild)};` +
            `for(var i=0;i<w.length;i++){var f=w[i][0],t=w[i][1];if(p.indexOf(f)===0&&p.length>f.length){` +
            `location.replace(t.charAt(t.length-1)==="/"?t+p.slice(f.length):t);return}}})()</script>`;
          fs.writeFileSync(notFound, fs.readFileSync(notFound, "utf8").replace("</head>", script + "</head>"));
        }
        logger.info(`wrote ${stubs} redirect pages`);
      },
    },
  };
}

// Validates every indexable page's <meta name="description"> after build:
// must be present, 120-160 characters, and not truncated with an ellipsis.
/** @returns {import("astro").AstroIntegration} */
function validateMetaDescriptions() {
  const MIN = 120;
  const MAX = 160;
  /** @param {string} s */
  const decode = (s) =>
    s
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&#x27;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">");

  return {
    name: "validate-meta-descriptions",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const root = decodeURIComponent(dir.pathname);
        /** @type {string[]} */
        const issues = [];

        /** @param {string} current */
        const walk = (current) => {
          for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
            const full = path.join(current, entry.name);
            if (entry.isDirectory()) {
              walk(full);
              continue;
            }
            if (!entry.name.endsWith(".html") || entry.name === "404.html") continue;
            const html = fs.readFileSync(full, "utf8");
            if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html) || /<meta[^>]+http-equiv="refresh"/i.test(html)) continue;

            const rel = "/" + path.relative(root, path.dirname(full));
            const route = rel === "/." ? "/" : rel;
            const match = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
            const desc = match ? decode(match[1]).trim() : "";

            if (!desc) {
              const hint = route.startsWith("/articles/") ? " (add it to src/data/article-meta.json)" : "";
              issues.push(`${route}: missing <meta name="description">${hint}`);
            } else if (/(\u2026|\.\.\.)$/.test(desc)) {
              issues.push(`${route}: truncated description (${desc.length} chars) -> "${desc}"`);
            } else if (desc.length < MIN || desc.length > MAX) {
              issues.push(`${route}: ${desc.length} chars (expected ${MIN}-${MAX}) -> "${desc}"`);
            }
          }
        };

        walk(root);
        if (issues.length === 0) {
          logger.info(`all indexable pages have valid ${MIN}-${MAX} char meta descriptions`);
          return;
        }

        const report = `${issues.length} meta description issue(s):\n  - ${issues.join("\n  - ")}`;
        const allowWarnOnly =
          process.env.STRICT_META !== "1" &&
          Boolean(process.env.CF_PAGES || process.env.WORKERS_CI || process.env.GITHUB_EVENT_NAME === "schedule");
        if (allowWarnOnly) {
          logger.warn(report);
        } else {
          throw new Error(report);
        }
      },
    },
  };
}

export default defineConfig({
  site: SITE,
  trailingSlash: "never",
  // Folder-style output (tools/index.html) so /tools works on any static host, not only Cloudflare Pages.
  // Inline every stylesheet into the page. The two small CSS files were render-blocking requests (about 150 ms on
  // mobile in Lighthouse), and inlining them costs ~10 KB of HTML, so the first paint no longer waits for them.
  build: { format: "directory", inlineStylesheets: "always" },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      changefreq: "weekly",
    }),
    legacyRedirects(),
    validateMetaDescriptions(),
  ],
  image: {
    responsiveStyles: false,
  },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
});
