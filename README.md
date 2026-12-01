<p align="center"><a href="https://sitechristmastree.com"><img src="banner.png" alt="Site Christmas Tree: a tiny Christmas tree for the corner of your website" width="100%"></a></p>

# Site Christmas Tree

A tiny Christmas tree for the corner of your website.

Pick a drawing, copy one snippet, paste it before `</body>`. The tree appears in the bottom corner on the day you choose (December 1 by default) and puts itself away after your last day (January 6 by default). Leave the snippet in and it comes back next year.

**Site and generator: https://sitechristmastree.com**

![The generator: a preview of the tree on a pretend page, with Santa's sleigh flying by on Christmas Eve](setup.png)

## What it does

- 88 original SVG drawings: trees, Santa and friends, decorations, and Christmas traditions from around the world.
- Lights twinkle, the tree sways a little, faces blink. Nothing moves under `prefers-reduced-motion`.
- Keeps its own calendar, by each visitor's date:
  - counts down to Christmas in an optional speech bubble, in the visitor's language (30 languages);
  - presents appear under the tree on December 10, 17 and 24, and are opened on Christmas Day;
  - a little Santa's sleigh flies over the tree on Christmas Eve;
  - on Christmas Day the tree sparkles and snow falls on it;
  - the greeting changes for the New Year.
- Click the tree for snow, around the tree or over the whole page.
- You choose the corner, the size, the first and last day, and which of the above are on.

## The drawings

![All 88 drawings](drawings.png)

## What it does not do

- No tracking, no cookies, no analytics.
- No dependencies.
- The self-contained snippet makes no network requests at all: the script and the drawing are inside it.
- It renders in a shadow root, so your CSS cannot change it and it cannot touch yours.
- It is hidden in print and shrinks on narrow screens.

## Two ways to install

### Self-contained (recommended)

Generate it at https://sitechristmastree.com and paste it in. Everything is in that one `<script>` tag, so it keeps working whatever happens to this project. It is about 20 to 25 kB depending on the drawing.

### One line

```html
<script async src="https://sitechristmastree.com/tree.js" data-tree="classic"></script>
```

Shorter, and it picks up improvements automatically. The script and the drawing load from sitechristmastree.com on each visit. If you would rather not depend on someone else's domain, use the self-contained snippet or host these files yourself.

Options for the one-line version:

| Attribute | Values | Default |
|---|---|---|
| `data-tree` | the id of a drawing, see the `trees` folder | required |
| `data-side` | `left`, `right` | `right` |
| `data-size` | `s`, `m`, `l`, or a width in pixels | `m` |
| `data-motion` | `still`, `gentle`, `lively` | `gentle` |
| `data-greeting` | `auto`, a language code such as `it`, or your own text | off |
| `data-countdown` | `off` | on |
| `data-gifts` | `off` | on |
| `data-sleigh` | `off` | on |
| `data-snow` | `off`, `page` | around the tree |
| `data-from` | first day, as `MM-DD` or `MM-DDTHH:MM` | `12-01` |
| `data-until` | last day, as `MM-DD` or `MM-DDTHH:MM` | `01-06` |
| `data-always` | present to show it all year | off |

## Files

- `index.html` is the site and the snippet generator.
- `tree.js` is the widget. The `mount` function in it is exactly what the self-contained snippet contains.
- `trees/all.js` holds every drawing, for the generator. `trees/<id>.js` holds one drawing each, for the one-line version.

There is no build step. To run it locally, serve the folder with any static file server.

## Host it yourself

Copy `tree.js` and the `trees` folder to your own server and point the `src` of the one-line snippet at your copy.

## Acknowledgements

The code and all the drawings were written with [Claude](https://claude.ai) Fable, an AI model by Anthropic, and directed by a human.

## License

MIT. The drawings are original and covered by the same license.
