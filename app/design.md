# Roshan Gautam · Hotkeys

The four keys on the home page introduce Roshan as an engineering leader, a builder, a writer, and someone who likes to play. The same keycaps become section links in posts. About tells the story through three illustrated postcards.

## Shared design

- Keep the four-square RG/04 mark, header, and footer in [Layout](./src/components/layout.js). Projects and Writing link to the shareable home page fragments `/#projects` and `/#writing`.
- [Tokens](./src/tokens.css) define the off-white background, near-black type, blue links and focus indicators, and orange punctuation. Use thin rules to separate groups.
- Archivo carries the large headings. DM Sans carries the body. IBM Plex Mono labels keys, code, and small details. The About page uses Instrument Serif, warm paper, and rust accents. Fonts ship locally.
- [Shared styles](./src/style.css) cover navigation, layout, reduced motion, and focus. Page-specific rules live in [styles](./src/styles/).
- Keep a visible way to perform each keyboard action with a pointer or touch. The article, archive, project links, and profile must remain readable without JavaScript.

## Controls

The footer on the home page and posts lets readers turn off letter and number shortcuts. This preference stays in the browser when local storage is available. Escape, arrow keys and clickable controls remain available.

| Page | Interaction |
| --- | --- |
| Home | Press 1 to Lead, 2 to Build, 3 to Write, or 4 to Play. Escape returns home. |
| Play | Play C, E, G, and A with 1–4. The last eight notes can loop. Sound starts on the first note. No recordings leave the page. |
| Writing | The three keys jump to headings. J moves forward, K goes back, and F toggles focus mode. Escape closes the viewer, contents, or focus mode. |
| About | Pick a place, swipe horizontally, or use the left and right arrows. Read the postcard to turn it over. Escape brings back the illustration. |

## Write a post

Create `content/blog/<slug>/index.md`. The directory name sets the URL. Keep published directories stable so existing links and RSS entries keep working.

```yaml
---
title: "Building a tool I use every day"
date: "2026-12-15"
description: "How I replaced a recurring manual step with a small script."
displayTitle: "A tool I use every day"
keycaps: shell
shortcuts: [1, 3, 4]
---
```

- Use a title and publication date. A short description is useful for link previews. The optional `displayTitle` shortens the large heading and lists while keeping the original title in metadata and RSS. The page supplies the final colored period.
- Use `##` for sections and `###` for subsections. The [build step](./src/lib/reading-blocks.js) assigns stable, unique fragments to level-two headings. Changing a heading changes its fragment.
- Choose `ai`, `azure`, `git`, `jigsaw`, `php`, `shell`, or `sql` for `keycaps`. The default is `shell`.
- Optional `shortcuts` are three distinct one-based positions in the outline. The default uses the first, middle, and last entries. Short posts gain links to the introduction or adjacent writing as needed.
- Use fenced code blocks with a language for highlighting and copying. Put a local Markdown image on its own line for a zoomable screenshot. Write useful alt text, which doubles as the caption.
- Use `archived: true` on a historical tutorial to display its original year and a notice about changing tools.

## Update content and artwork

The profile and project links come from [the shared profile](../api/about/data.json). [Project ordering and labels](./src/lib/projects.js) control how they appear. The short letters and journey controls live in [Postcards](./src/components/postcards.js).

Keep each [keyboard illustration](./static/hotkeys/) and its pressed frames at the same size and camera angle. For each model, the base WebP has no suffix and the frames use `-1`, `-2`, and so on. The percentage polygons in [hotspots.json](./src/components/hotspots.json) map keys to buttons and links. Change those together. The [postcard images](./static/postcards/) have 1280 and 2560 pixel versions.

## Verify

From `app/`, run `npm ci`, `npm test`, `npm run build`, and `npm run serve`. Check a narrow viewport, tab through the interactive keys, follow a direct section URL, and try focus mode partway through a post. Run `swa build` from the repository root to include the Azure Functions build.
