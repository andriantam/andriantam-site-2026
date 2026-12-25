// llms.txt: a plain-language summary of the site for AI assistants and answer engines.
import type { APIRoute } from "astro";
import { SITE } from "../config/site";
import { PAST_WORK, FAQ } from "../data/content";
import { RESUME } from "../data/resume";
import { getArticles } from "../lib/blogger";
import { getAlbums, CATEGORY_LABELS } from "../lib/flickr";

export const GET: APIRoute = async () => {
  const [articles, albums] = await Promise.all([getArticles(), getAlbums()]);
  const u = (p: string) => `${SITE.url}${p}`;
  const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} (${SITE.person}) is based in ${SITE.location.city}. Contact: ${SITE.email}.

"${SITE.tagline}"

${SITE.availability}

## What I do

- **Software engineering**: full-stack development, with React, Next.js and Angular. Nearly ten years of delivery for banks, financial services and industry, including six years at McKinsey & Company.
- **Applied AI**: LLM chatbots, AI-assisted video and content workflows, and MCP (Model Context Protocol) tools that give AI assistants access to real data.
- **Techie life**: cars, cameras, coffee and code.

## Previous work

Photography and video done before the software focus. This is a record of past work, not an offer.

${PAST_WORK.map((s) => `- **${s.title}**: ${s.body}`).join("\n")}

## Background

${RESUME.summary}

${RESUME.experience.map((e) => `- ${e.title}, ${e.org} (${e.period})`).join("\n")}

## Frequently asked

${FAQ.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Key pages

- [Home](${u("/")}): an interactive story. A night sky of everything I do, then a drive up a mountain pass through the chapters of my career, ending with contact details
- [Atlas](${u("/atlas")}): every skill, role, project and place, and how they connect
- [Previous work](${u("/portfolio")}): photography and video done before the software focus, with clients and testimonials; ${albums.length} photo albums plus videography
- [Gallery](${u("/gallery")}): personal photography, with no clients or briefs
- [Videography](${u("/portfolio/videography")})
- [Resume](${u("/resume")})
- [Articles](${u("/articles")})
- [Tools, apps and games](${u("/tools")}): a grid of free tools, apps and games by andriantam that run in the browser
- [Photography Simulator](${u("/tools/photography-simulator")}): a free 3D photography simulator game in the browser with seven lenses and physically based exposure, depth of field and motion blur
- [Crop Factor Converter](${u("/tools/crop-factor")}): a free calculator that converts a prime focal length or a zoom range to its 35mm full frame, medium format or other sensor equivalent
- [Focal Length Comparer](${u("/tools/focal-length-comparer")}): a free tool that shows up to four focal lengths, 24mm to 300mm, as coloured boxes on one photo with each lens's framing beside it
- [Through the Wall](${u("/tools/through-the-wall")}): a free webcam game for one or two players: strike the pose to fit through a wall's person-shaped hole, with body tracking on-device

## Previous work albums

${albums.map((a) => `- [${a.title}](${u(`/portfolio/${a.slug}`)}): ${a.categories.map((c) => CATEGORY_LABELS[c] ?? c).join(", ")}, ${a.count} photos`).join("\n")}

## Articles

${articles.map((a) => `- [${a.title}](${u(`/articles/${a.slug}`)}): ${a.excerpt}`).join("\n")}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
};
