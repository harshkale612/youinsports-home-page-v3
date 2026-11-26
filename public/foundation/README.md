# Foundation page photographs

The YouInSports Foundation page (`/foundation`) shows two photographs, one for
each of the people it's about. Both are in this folder. If a file goes missing,
its frame shows a styled placeholder, never a broken image.

| Filename | Where it appears | Shape | Export at |
| --- | --- | --- | --- |
| `shraddha-kadu-portrait.webp` | Shraddha Kadu's story, her portrait | 4:5 portrait | 1600 × 2000 px |
| `roshan-ingole-founder.webp` | Founder section, Roshan Ingole's portrait | 4:5 portrait | 1600 × 2000 px |

## Replacing a photograph

1. Export it at the shape and size in the table above. WebP is best; JPEG or
   PNG also work (see "Other file types").
2. Save it in this folder under the exact filename shown, replacing the old one.
3. Refresh the page in development, or redeploy. You don't need to change any
   code.
4. Update the photograph's `alt` text in `src/data/foundation.ts` so it says
   what the new photograph actually shows.

## Framing

Each frame keeps its shape whatever photograph is put in it, so a photograph
of a different shape is cropped rather than squashed. The picture also drifts
a little inside its frame as the page scrolls, which trims about 5% from each
edge, so leave a little room around faces. To keep a different part in view,
change `focus` for that photograph in `src/data/foundation.ts`. It takes a CSS
`object-position` value, such as `"50% 20%"`.

## Other file types

To use a `.jpg` or `.png`, save it under the same name with its own extension
and change the extension in that photograph's `src` in
`src/data/foundation.ts`.

## What not to use

Please use real photographs of the people named. Don't use stock photography
or AI-generated images.
